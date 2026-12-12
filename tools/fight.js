// 首领战量化：进指定墟，走到最深处，自动打完一个首领，统计出手次数与总伤害。
// 用法：node tools/fight.js <账号> <密码> <角色名> <墟id> <房间数> <首领名> [观测秒数]
// 房间数 8 表示要按 7 次 n 才到最里面那一间。
// 统计口径：战斗面板每打一下会发一条 hp 变化（type:"sc"），按角色 id 收血线，
// 掉得最多的那个就是首领，掉血次数等于命中次数。
const http = require('http');
const WebSocket = require('ws');

const HOST = '127.0.0.1', PORT = 8088, WSPORT = 31300;
const [user, pwd, roleName, fbId, roomCount, bossName, watchSec, prepLv] = process.argv.slice(2);
if (!bossName) {
    console.log('用法：node tools/fight.js <账号> <密码> <角色名> <墟id> <房间数> <首领名> [观测秒数]');
    process.exit(1);
}
const rooms = parseInt(roomCount || '8');

function post(path, body) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(body);
        const req = http.request({
            host: HOST, port: PORT, path, method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
        }, res => {
            let buf = '';
            res.on('data', c => buf += c);
            res.on('end', () => { try { resolve(JSON.parse(buf)); } catch (e) { reject(e); } });
        });
        req.on('error', reject);
        req.end(data);
    });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

const series = {};   // id -> [hp,...]
const maxHp = {};    // id -> max_hp
let bossKilled = false;
let meId = null;

async function main() {
    const login = await post('/api/user/login', { code: user, pwd });
    if (login.code !== 1) { console.log('登录失败', JSON.stringify(login)); process.exit(1); }
    const ws = new WebSocket(`ws://${HOST}:${WSPORT}`);
    let entered = false;

    ws.on('open', () => ws.send(`${login.u} ${login.p}`));
    ws.on('message', raw => {
        const msg = raw.toString();
        for (const m of msg.matchAll(/\{type:"sc",id:"([^"]+)",hp:(\d+)\}/g)) {
            const id = m[1], hp = parseInt(m[2]);
            (series[id] = series[id] || []).push(hp);
        }
        for (const m of msg.matchAll(/id:"([^"]+)",name:"[^"]*",[^}]*max_hp:(\d+)/g)) {
            maxHp[m[1]] = parseInt(m[2]);
        }
        if (/死了！/.test(msg) && msg.includes(bossName)) bossKilled = true;
        if (/你(?:口中喷出|已经陷入半昏迷)|倒在地上,死了/.test(msg)) console.log('[我方危险] ', msg.split('\n').filter(l => l).slice(-2).join(' | '));
        const roles = /type:'roles',roles:\[(.*)\]/s.exec(msg);
        if (roles && !entered) {
            const ids = [...roles[1].matchAll(/id:'([^']+)'/g)].map(x => x[1]);
            const names = [...roles[1].matchAll(/name:'([^']+)'/g)].map(x => x[1]);
            entered = true;
            const i = Math.max(0, names.indexOf(roleName));
            clearTimeout(stuck);
            meId = ids[i];
            console.log('角色', names[i], ids[i]);
            ws.send('login ' + ids[i]);
            run();
        }
    });
    ws.on('error', e => { console.log('连接错误', e.message); process.exit(1); });
    // 兜底：登录失败或对面没回话时不要一直挂着
    const stuck = setTimeout(() => { console.log('超时：没有进入角色，可能角色还在线上'); process.exit(2); }, 20000);
    ws.on('message', raw => {
        const t = raw.toString();
        if (/loginerror/.test(t)) { console.log('登录被拒：', t); process.exit(3); }
    });

    async function run() {
        await sleep(2200);
        if (prepLv) {                // 按这一档把武枢与装备调到匹配水平，模拟正常玩家
            ws.send('dev reset');     // 先回白板，免得上一轮加成叠在上面
            await sleep(600);
            ws.send('dev lv ' + prepLv);
            await sleep(600);
            ws.send('dev gear ' + Math.round(parseInt(prepLv) / 500));
            await sleep(600);
        }
        ws.send('dev heal');
        await sleep(500);
        ws.send('dev jl');           // 重置副本精力，否则连点几次就进不去
        await sleep(400);
        ws.send('dev fb 44');        // 墟是顺序解锁的，测深处那几个得先把进度推上去
        await sleep(700);
        ws.send('cr over');          // 如果上次还留在副本里，先结算出来
        await sleep(1600);
        ws.send('cr ' + fbId + ' 0 0');
        await sleep(1600);
        if (!entered) console.log('（进墟后没有房间刷新，可能被门槛拦了）');
        for (let i = 0; i < rooms - 1; i++) { ws.send('n'); await sleep(750); }
        await sleep(900);
        ws.send('kill ' + bossName);
        await sleep((parseInt(watchSec || '150')) * 1000);

        // 找出挨打最多的那条血线
        let bossId = null, drop = 0;
        for (const id in series) {
            const s = series[id];
            if (s.length < 2) continue;
            const d = s[0] - s[s.length - 1];
            if (d > drop) { drop = d; bossId = id; }
        }
        console.log('\n=== 汇总 ===');
        if (!bossId) { console.log('没找到有效战斗记录，可能没进墟或没打起来'); process.exit(0); }
        const s = series[bossId];
        let hits = 0;
        for (let i = 1; i < s.length; i++) if (s[i] < s[i - 1]) hits++;
        console.log('首领', bossName, bossId, '血线采样', s.length, '条');
        console.log('起始', maxHp[bossId] || s[0], '→ 结束', s[s.length - 1], '，累计掉血', (maxHp[bossId] || s[0]) - s[s.length - 1]);
        console.log('命中次数', hits, '，平均每击', hits ? Math.round(((maxHp[bossId] || s[0]) - s[s.length - 1]) / hits) : 0);
        console.log('是否击杀', bossKilled);
        const mine = series[meId] || [];
        if (mine.length) {
            let low = mine[0], lowAt = 0;
            for (let i = 0; i < mine.length; i++) if (mine[i] < low) { low = mine[i]; lowAt = i; }
            console.log('我方血线 起始/max', maxHp[meId] || mine[0], '，最低', low, '（第' + lowAt + '条采样）');
        }
        process.exit(0);
    }
}
main().catch(e => { console.log('出错', e.message); process.exit(1); });
