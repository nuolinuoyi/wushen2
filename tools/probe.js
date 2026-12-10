// 实机探针：起服务后用它连 WS 跑一遍指令，把过程打到屏幕。
// 用法：node tools/probe.js <账号> <密码> <角色名或id> "<指令1>" "<指令2>" ...
// 指令支持 "sleep:2000" 表示等两秒。结果按行输出，方便 grep。
const http = require('http');
const WebSocket = require('ws');

const HOST = '127.0.0.1', PORT = 8088, WSPORT = 31300;

function post(path, body) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify(body);
        const req = http.request({
            host: HOST, port: PORT, path, method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(data) }
        }, res => {
            let buf = '';
            res.on('data', c => buf += c);
            res.on('end', () => {
                try { resolve(JSON.parse(buf)); } catch (e) { reject(new Error('返回不是 JSON: ' + buf)); }
            });
        });
        req.on('error', reject);
        req.end(data);
    });
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

async function main() {
    const [user, pwd, roleArg, ...cmds] = process.argv.slice(2);
    if (!user || !pwd) {
        console.log('用法：node tools/probe.js <账号> <密码> <角色名或id> "<指令>" ...');
        process.exit(1);
    }
    const login = await post('/api/user/login', { code: user, pwd });
    if (login.code !== 1) { console.log('登录失败', JSON.stringify(login)); process.exit(1); }
    const ws = new WebSocket(`ws://${HOST}:${WSPORT}`);
    let roleId = null;
    let done = false;

    ws.on('open', () => ws.send(`${login.u} ${login.p}`));
    ws.on('message', raw => {
        const msg = raw.toString();
        console.log(msg);
        const m = /type:'roles',roles:\[(.*)\]/s.exec(msg);
        if (m && !roleId) {
            const ids = [...m[1].matchAll(/id:'([^']+)'/g)].map(x => x[1]);
            const names = [...m[1].matchAll(/name:'([^']+)'/g)].map(x => x[1]);
            if (!ids.length) { console.log('没有角色'); process.exit(1); }
            let idx = 0;
            if (roleArg) {
                const i = names.indexOf(roleArg);
                if (i >= 0) idx = i;
                else if (ids.includes(roleArg)) idx = ids.indexOf(roleArg);
            }
            roleId = ids[idx];
            console.log('--- 进入角色 ' + names[idx] + ' (' + roleId + ') ---');
            ws.send('login ' + roleId);
            runCmds();
        }
    });
    ws.on('error', e => { console.log('连接错误', e.message); process.exit(1); });

    async function runCmds() {
        await sleep(2000);
        for (const c of cmds) {
            if (c.startsWith('sleep:')) { await sleep(parseInt(c.slice(6))); continue; }
            console.log('\n>>> ' + c);
            ws.send(c);
            await sleep(1200);
        }
        await sleep(1500);
        done = true;
        ws.close();
        process.exit(0);
    }
    setTimeout(() => { if (!done) { console.log('超时退出'); process.exit(2); } }, 240000);
}

main().catch(e => { console.log('出错', e.message); process.exit(1); });
