const fs = require('fs'), p = require('path');
const SKILL_INDEX = require('./skill_index.json');
const ROOT = '/home/user/Doubao/chats/9562151181432322/wushen2/world';

// 与 tools/sim.js 保持同一套玩家实配模型：武器 30*S + 武录 2.8*S + 基础力量 20
const S = lv => Math.pow(1.75, lv / 500);
const P = lv => 20 + 32.8 * S(lv);

// # | 墟名 | 阶 | 录阶门槛 | 房间数 | 首领 | 核心掉落（枢位, 阶） | 主题 | 一句话
const XU = [
    [1, '落砂坳', 0, 0, 3, '砂背兽', 'sword,0', 'sand', ''],
    [2, '枯井巷', 0, 50, 4, '井底人', 'unarmed,0', 'town', '井早就干了，绳子还在井沿上挂着，一直没人收。'],
    [3, '断桥', 0, 120, 3, '桥鬼', 'blade,0', 'town', '桥断了一半，剩下那半段还架在河上，走过去的人都说桥在喘。'],
    [4, '旧仓', 0, 200, 4, '仓守', 'club,0', 'town', '仓里的粮早就搬空了，只剩下一层层落下来的灰和谷壳。'],
    [5, '矾楼地窖', 1, 500, 5, '账房先生', 'sword,1', 'hall', '地窖里还留着矾的酸味，账本一摞摞堆在墙角，没人来核对。'],
    [6, '灰塔一层', 1, 600, 5, '苦修者', 'force,1', 'tower', '塔门没有锁，门轴却在响，像有人每天都开门开了一百年。'],
    [7, '长御营', 1, 700, 5, '都尉', 'staff,1', 'army', '营门还立着，旗早没了，营里的人照样按点换岗。'],
    [8, '落雁渡', 1, 850, 4, '马贼头', 'dodge,1', 'ferry', '渡口只剩两根木桩，船没了，水面上还在起波纹。'],
    [9, '空渡桥下', 2, 1000, 6, '拾武人', 'unarmed,2', 'ferry', '桥底下是一片干河床，砂里埋着一层叠一层的旧兵器。'],
    [10, '无声巷', 2, 1100, 5, '影', 'throwing,2', 'silent', '这条巷子里的声音会被吃掉，你喊一声，只听见自己的心跳。'],
    [11, '砂下城', 2, 1250, 6, '城相', 'parry,2', 'sand', '城整个沉在砂里，只露出一圈屋脊，像谁把城按进了地里。'],
    [12, '铁鸦巢', 2, 1400, 5, '鸦母', 'whip,2', 'silent', '巢是铁做的，鸦不叫，只在夜里成群地落在墙头。'],
    [13, '长御旧垒', 3, 1500, 7, '老将', 'staff,3', 'army', '垒墙塌了一半，塌口边上还插着一根没倒的旗杆。'],
    [14, '灰塔三层', 3, 1650, 6, '缄默者', 'bite,3', 'tower', '这一层没有窗，墙上的灰有指头厚，脚印一直排到里面去。'],
    [15, '落雁马场', 3, 1800, 6, '驯马人', 'blade,3', 'ferry', '马场空了，栏杆还在，砂地上留着马蹄印，很新。'],
    [16, '无声镜厅', 3, 1950, 6, '双影', 'throwing,3', 'silent', '厅里立着一面面碎镜，镜子里的人比你早动半拍。'],
    [17, '矾楼金库', 4, 2000, 8, '大掌柜', 'sword,4', 'hall', '金库的门开着，一格一格的空框排下去，像一排没牙的嘴。'],
    [18, '砂海', 4, 2150, 7, '砂王', 'blade,4', 'sand', '砂海没有边，风一停，你就能听见砂在下面慢慢挪。'],
    [19, '空渡废寺', 4, 2300, 7, '无面僧', 'force,4', 'ferry', '寺里的佛像都没有脸，香灰还能捏成形状。'],
    [20, '灰塔深井', 4, 2450, 7, '井主', 'unarmed,4', 'tower', '塔心是一口井，井口封着铁盖，铁盖上有一圈手印。'],
    [21, '长御烽台', 5, 2500, 8, '烽帅', 'staff,5', 'army', '烽台的火早灭了，台上的人还在按旧例送烟。'],
    [22, '无声钟楼', 5, 2650, 7, '敲钟人', 'throwing,5', 'silent', '钟是哑的，敲下去没有声音，钟身却在震。'],
    [23, '落雁断崖', 5, 2800, 7, '崖主', 'dodge,5', 'ferry', '崖下是空的，风从下面吹上来，带着一股水汽。'],
    [24, '矾楼天台', 5, 2950, 8, '楼主影', 'sword,5', 'hall', '天台上摆着一张空桌，桌上有两副碗筷，都没动过。'],
    [25, '砂底墓', 6, 3000, 9, '墓主', 'force,6', 'sand', '墓是整块砂石凿出来的，墓门上没有字，只有一道划痕。'],
    [26, '九垠裂隙', 6, 3150, 8, '裂隙兽', 'sword,6', 'sand', '裂隙往下没有底，砂一直在往里掉，掉下去就不响了。'],
    [27, '空渡旧港', 6, 3300, 8, '港督', 'whip,6', 'ferry', '港里泊着船，船都是空的，缆绳还系在桩上，拧得很紧。'],
    [28, '灰塔塔顶', 6, 3450, 9, '塔主', 'bite,6', 'tower', '塔顶没有栏杆，风很大，站上去能看见整个九垠在自己脚下转。'],
    [29, '沉城', 7, 3500, 10, '城骸', 'blade,6', 'town', '城沉了，屋脊从砂里露出半截，像一群低头的人。'],
    [30, '无声墓园', 7, 3650, 8, '送葬者', 'throwing,6', 'silent', '墓碑上刻着名字，名字都被磨平了，只剩下刻痕的深浅。'],
    [31, '长御皇陵', 7, 3800, 10, '守陵将', 'staff,6', 'army', '陵前的石道一直往上，石兽少了头，队列还是整的。'],
    [32, '落雁风场', 7, 3950, 9, '风主', 'dodge,6', 'ferry', '这里一年只停一次风，谁也不知道是哪一天。'],
    [33, '矾楼浮船', 8, 4000, 10, '船主', 'sword,6', 'hall', '船浮在干地上，船底没有水，帆还是张着的。'],
    [34, '砂眼', 8, 4150, 9, '眼兽', 'unarmed,6', 'sand', '砂眼里有东西在看，你看回去，它也不躲。'],
    [35, '空渡天梯', 8, 4300, 10, '梯守', 'parry,6', 'ferry', '梯子架在空处，一级一级往上，谁也没数过到底有多少级。'],
    [36, '灰塔无光层', 8, 4450, 9, '无光者', 'force,6', 'tower', '这一层没有光，睁着眼和闭着眼一样，走路要靠摸。'],
    [37, '长御天关', 9, 4500, 11, '关主', 'staff,6', 'army', '关口卡在两山之间，关门的门轴是铁铸的，锈成了红色。'],
    [38, '无声王座', 9, 4650, 10, '王座影', 'throwing,6', 'silent', '王座上没有人，座前的台阶却有一级是温的。'],
    [39, '落雁绝壁', 9, 4800, 10, '绝壁主', 'blade,6', 'ferry', '绝壁上凿着一排脚窝，往上通到看不见的地方。'],
    [40, '砂海尽头', 9, 4950, 10, '尽头', 'sword,6', 'sand', '砂到这儿就断了，前面是一片空的白色，没有砂也没有风。'],
    [41, '九垠之心', 10, 5000, 12, '心兽', 'force,6', 'sand', '九垠是有心的，心在这里跳，跳得比人慢。'],
    [42, '灰塔之巅', 11, 5500, 12, '塔魂', 'unarmed,6', 'tower', '塔尖上什么都没有，只有一块被磨平的石头，坐上去是热的。'],
    [43, '长御最后城', 11, 5750, 12, '末帝影', 'staff,6', 'army', '最后一座城没有城墙，城门就立在空地上，谁都能进。'],
    [44, '无字墟', 12, 6000, 12, '无字', 'sword,6', 'silent', '这里没有字，走进去，连自己的名字都想不起来。']
];



// —— 主题素材 ——
// 每套 12 个房间名，按深浅排；按房间数均匀取样，首尾不动
const ROOM_LABELS = {
    sand: ['砂坎', '砂脊', '砂窝', '砂沟', '浅坑', '砂壁', '砂坡', '砂眼', '砂肚', '砂喉', '砂心', '砂底'],
    town: ['巷口', '旧檐', '断墙', '空铺', '后院', '地窖门', '瓦堆', '井沿', '暗屋', '内堂', '账房', '仓底'],
    tower: ['塔门', '石阶', '一层回廊', '二层梯口', '三层台', '断栏', '井道', '暗梯', '高台', '塔腰', '顶檐', '塔心'],
    ferry: ['渡口', '木栈', '旧船坞', '桥墩', '浅滩', '马厩', '断崖边', '风口', '废寺门', '石梯', '梯顶', '崖底'],
    army: ['营门', '校场', '哨棚', '兵器堆', '马厩', '垒墙', '烽台脚', '台顶', '旗杆下', '旧帐', '关道', '关门'],
    silent: ['巷口', '无灯处', '镜子边', '钟楼下', '钟室', '墓道', '碑林', '空座', '王座前', '无光道', '心口', '无字处'],
    hall: ['门下', '前厅', '廊道', '梯口', '夹层', '暗格', '货架后', '内库', '账房', '库底', '顶层', '顶棚']
};

// 每套 10 条房间描写，按房间序号轮着用
const ROOM_DESCS = {
    sand: [
        '脚下是松的，走一步陷半步，鞋里灌满了砂。',
        '风从坡上压下来，砂贴着地面跑，像水在流。',
        '砂面有一道道浅浅的纹，是昨夜的风留下的，今天又换了方向。',
        '这里的砂颜色发暗，抓一把，指缝里漏下去的还是砂。',
        '有一截枯木半埋在砂里，木头早就空了，敲上去是闷的。',
        '抬头看，天是白的，砂是白的，中间那条线看不清。',
        '空气里有股干的味道，像晒了很久的骨头。',
        '砂底下有东西在挪，很慢，挪一下就停一下。',
        '这里的砂比别处细，踩上去几乎没有声音。',
        '四周安静得过分，安静到能听见自己的血在耳朵里走。'
    ],
    town: [
        '屋顶的瓦碎了一半，剩下的那半边压着一层砂。',
        '门框还在，门没了，门槛上有一道被踩出来的凹。',
        '墙根下堆着旧东西，翻一翻，全是没用的。',
        '院里有一口锅，锅底结了很厚的一层，撬不动。',
        '这条巷子窄，两边的墙伸手就能同时摸到。',
        '檐下挂着一段绳子，风一吹就撞墙，撞得很轻。',
        '地上有一排脚印，走到一半就没有了，像人凭空站住。',
        '屋里的桌椅还摆着，桌上的碗是空的，扣着。',
        '窗户纸早烂了，从外面能看见里面，里面也能看见外面。',
        '这条街上以前应该很热闹，现在只剩下热闹留下的空壳。'
    ],
    tower: [
        '石阶被踩得很光，中间低两边高，是很多只脚磨出来的。',
        '墙上的灰一抹就下来一层，抹开的地方比别处白。',
        '这里的风是回旋的，从下面上来，到这儿撞一下又下去。',
        '栏杆断了几根，断口很齐，不像自然断的。',
        '有人在墙上刻过字，刻得很浅，认不出来。',
        '越往上空气越薄，呼吸变浅，心跳变响。',
        '塔里没有声音，只有自己的脚步，一步一个回声。',
        '角落里堆着蒲团，坐过的痕迹还在，人没了。',
        '有一盏灯，灯芯还在，油早干了，灯身是热的。',
        '抬头是一片黑，看不见顶，也看不见光。'
    ],
    ferry: [
        '水早就没了，河床露着，砂上有一层干枯的水草。',
        '木桩上系着绳，绳被水泡过又晒干，硬得像骨头。',
        '这里能听见水声，可四周一滴水也没有。',
        '风从对岸过来，带着一股凉，凉得不合季节。',
        '栈板一块块断着，踩上去会晃，晃完还是站得住。',
        '岸边有一堆碎木，拼起来大概是一条船。',
        '砂里有半只手露在外面，抓着一截断绳。',
        '这里的天比别处低，云压得很近。',
        '远处有船影，走近了才发现是一块立着的石头。',
        '渡口的地界上刻着一道线，线两边的人各走各的。'
    ],
    army: [
        '营帐的杆子还立着，帐布没了，只剩骨架。',
        '校场的地是夯过的，硬，踩上去像踩在石头上。',
        '兵器堆里挑一挑，多半是断的，刃口卷了。',
        '这里的脚印最整齐，一排一排，像是还在操练。',
        '旗杆上挂着一块布，布上的颜色只剩一种。',
        '火堆早就冷了，灰堆里还有没烧完的木头。',
        '墙上钉着名册，纸脆了，碰一下就碎。',
        '马厩里没有马，槽里的草却还是新的。',
        '这里说话会传很远，传出去就听不见回来的。',
        '风一起，整片空地都在响，像很多人在同时呼吸。'
    ],
    silent: [
        '走到这里，声音就没了，脚步落在砂上没有回声。',
        '墙上没有灯，却有一点亮，找不到亮从哪来。',
        '镜子里的人先动，你不动，它也慢慢停了。',
        '这里的空气是稠的，说话要用力，说出来还是轻的。',
        '地上有一道长长的影子，没有东西能投出它。',
        '名字在这里会变轻，念出来，像念别人的名字。',
        '这里的时间不太对，你觉得过了很久，其实只走了几步。',
        '有什么在你身后跟着，回头，什么都没有。',
        '安静不是没有声音，是所有声音都被收走了。',
        '这里的每一样东西都像在等你先动。'
    ],
    hall: [
        '门是半开的，推一下，门轴响得很长。',
        '厅里摆着长桌，桌上落了厚厚一层灰，手一按就是一个印。',
        '墙边架子一直排到顶，格子空着，标签还在。',
        '这里的地板比别处凉，踩上去，凉意顺着脚往上走。',
        '角落的柜子锁着，锁是新的，柜子很旧。',
        '空气里有股陈味，像开了很久的坛子。',
        '梯子窄，木头包了铁，扶手被摸得发亮。',
        '有一扇窗，窗外是砂，砂已经堆到窗台。',
        '地上有一摊干掉的印，形状像人趴着。',
        '这里的回声比别处短，喊一声，声音很快就没了。'
    ],
};

// 每套 8 个杂兵名，按墟号与房号错位取样
const MON_NAMES = {
    sand: ['砂背兽', '砂蛭', '砂魇', '伏砂影', '砂啮', '褐砂虫', '砂里手', '埋砂人'],
    town: ['游手', '破瓦客', '檐上影', '拾荒人', '巷中鬼', '墙后手', '搬货人', '无主仆'],
    tower: ['苦修者', '缄默者', '阶上影', '攀塔人', '灰袍', '井下客', '石阶兽', '闭目僧'],
    ferry: ['渡口鬼', '马贼', '崖上影', '撑船人', '落水客', '断绳手', '风口兽', '旧港役'],
    army: ['逃卒', '都尉影', '老卒', '甲下骨', '守烽人', '马夫', '关下影', '残旗手'],
    silent: ['影', '无面人', '敲钟人', '镜中人', '送葬者', '守墓人', '座下影', '无字客'],
    hall: ['账房影', '守库人', '柜后手', '伙计', '搬箱人', '暗格里的人', '看门人', '数钱的手']
};

// 首领台词
const BOSS_LINES = [
    '它比这里的东西都老，动一下，砂就落一层。',
    '它不看你，看的是你身后。',
    '它的手一直攥着，没松开过。',
    '它守着一样东西，那样东西早就不在了。',
    '它在这里待得太久，久到自己成了这里的一部分。',
    '它走路没有声音，停下也没有。'
];

// 杂兵随笔
const MON_LINES = [
    '它一直在动，像被什么推着，停不下来。',
    '它不主动，你走近一步，它才动一下。',
    '它的动作很熟，像在这儿待了很久，早就练顺了。',
    '它看你的时候不眨眼，也不躲。',
    '它身上全是砂，抖一抖，落下来能堆一小堆。',
    '它不喊，也不退，就站在那儿等你先动。'
];

function num(v) {
    return Math.round(v).toString();
}

// 按房间数与深度取样房间名
function labelsOf(theme, count) {
    const list = ROOM_LABELS[theme];
    if (count <= 1) return [list[0]];
    const out = [];
    for (let i = 0; i < count; i++) {
        out.push(list[Math.round(i * (list.length - 1) / (count - 1))]);
    }
    return out;
}

let areas = 0, rooms = 0, npcs = 0;
for (const [no, name, stage, lv, roomCount, bossName, dropRef, theme, tagline] of XU) {
    if (no === 1) continue; // 落砂坳是手写的样板，不覆盖
    const id = 'xu_' + String(no).padStart(2, '0');
    const dir = p.join(ROOT, 'map', 'xu', id);
    fs.mkdirSync(dir, { recursive: true });
    fs.mkdirSync(p.join(ROOT, 'npc', 'xu', id), { recursive: true });
    fs.mkdirSync(p.join(ROOT, 'area', 'xu'), { recursive: true });

    const gjp = P(lv);
    const [dropBase, dropGrade] = dropRef.split(',');
    const menList = SKILL_INDEX[dropBase] || [];
    const men = menList[no % menList.length] || menList[0];
    const bookId = men && men.items[parseInt(dropGrade)] ? men.items[parseInt(dropGrade)] : men.items[men.items.length - 1];
    // 首领必掉的那一本：换一门、同一档，逼玩家把同枢的支脉也走一遍
    // 掉什么兵器看这一墟的武枢：练刀的人不该只捡到剑
    const WMAP = { sword: 'jian', blade: 'dao', staff: 'qiang', club: 'gun', whip: 'bian', throwing: 'anqi' };
    const wf = WMAP[dropBase] || 'jian';
    const men2 = menList[(no * 3 + 1) % menList.length] || menList[0];
    let bookId2 = men2.items[parseInt(dropGrade)] || men2.items[men2.items.length - 1];
    if (bookId2 === bookId && menList.length > 1) {
        const men3 = menList[(no * 3 + 2) % menList.length];
        bookId2 = men3.items[parseInt(dropGrade)] || men3.items[men3.items.length - 1];
    }
    const mapEntries = [];
    const labels = labelsOf(theme, roomCount);
    const descs = ROOM_DESCS[theme];
    const mons = MON_NAMES[theme];

    for (let i = 0; i < roomCount; i++) {
        const rid = 'xu/' + id + '/r' + i;
        const rname = labels[i];
        const exits = [];
        if (i > 0) exits.push('south: "' + 'xu/' + id + '/r' + (i - 1) + '"');
        if (i < roomCount - 1) exits.push('north: "' + 'xu/' + id + '/r' + (i + 1) + '"');
        const isLast = i === roomCount - 1;
        // 第一间撒一枚砂金，最深一间钉一架书架（翻一次给两页同枢的旁门录）
        const objLine = (i === 0 ? `this.set_obj(["money/gold", 1]);\n` : '')
            + (isLast ? `this.set_obj(["xu/shujia", 1]);\n` : '');
        const intro = i === 0 && tagline ? tagline + '\\n' : '';
        const dline = descs[(no + i) % descs.length];

        fs.writeFileSync(p.join(dir, 'r' + i + '.js'), `this.inherits(ROOM);
this.name = "${rname}";
this.desc = "${intro}${dline}";
this.exits = { ${exits.join(', ')} };
${isLast ? `this.set_npc("xu/${id}/boss");` : `this.set_npc("xu/${id}/m${i >= roomCount - 2 ? 2 : (i >= (roomCount - 2) / 2 ? 1 : 0)}");`}
${objLine}`);
        rooms++;

        mapEntries.push(`    { n: "${rname}", id: "${rid}", p: [0, ${-i}], exits: [${i > 0 ? '"s"' : ''}${i > 0 && i < roomCount - 1 ? ',' : ''}${i < roomCount - 1 ? '"n"' : ''}] }`);
    }

    // 三档怪 + 一个首领：普通 9 倍血、精英 16 倍、守关 24 倍（设计里的四档预算）
    const TIERS = [
        { hp: 9, atk: 0.20, kind: "普通", reward: ['"res/bone"', '"money/gold"'] },
        { hp: 16, atk: 0.21, kind: "精英", reward: ['"res/bone"', '"money/gold"', '"money/gold"'] },
        { hp: 24, atk: 0.22, kind: "守关", reward: ['"res/bone"', '"money/gold"', '"money/gold"', '"book/zhushu"', '"xu/xinwu"'] }
    ];
    for (let k = 0; k < 3; k++) {
        const T = TIERS[k];
        const gj = gjp * T.atk;
        const hp = Math.round(gjp * T.hp);
        const monName = mons[(no + k) % mons.length];
        const monLine = MON_LINES[(no + k) % MON_LINES.length];
        fs.writeFileSync(p.join(ROOT, 'npc', 'xu', id, 'm' + k + '.js'), `this.inherits(NPC);
this.set({
    name: "${monName}",
    desc: "${name}的${labels[Math.min(labels.length - 1, k + 1)]}一带常见的东西。${monLine}",
    title: "${name}·${TIERS[k].kind}",
    gender: 0,
    age: ${10 + k * 6},
    score: ${10 + stage * 5},
    family: FAMILIES.MONSTER,
    level: ${lv},
    str: 10,
    con: 10,
    dex: 10,
    max_mp: ${num(gjp * 0.5)},
    max_hp: ${hp},
    prop: { gj: ${num(gj)}, fy: ${num(gj * 0.2)}, mz: ${num(gj * 0.55)}, ds: ${num(gj * 0.55)} }
});
this.skill_map(["unarmed", ${Math.min(120, 10 + stage * 10 + k * 15)}], ["dodge", ${Math.min(120, 10 + stage * 10 + k * 15)}], ["parry", ${Math.min(120, 10 + stage * 10 + k * 15)}]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = [${TIERS[k].reward.join(', ')}];
`);
        npcs++;
    }

    const bgj = gjp * 0.23, bhp = Math.round(gjp * 32);
    const bossLine = BOSS_LINES[no % BOSS_LINES.length];
    fs.writeFileSync(p.join(ROOT, 'npc', 'xu', id, 'boss.js'), `this.inherits(NPC);
this.set({
    name: "${bossName}",
    desc: "${bossLine}它守在${name}最深的地方，不喊，也不退。",
    title: "${name}·守",
    gender: 0,
    age: ${30 + stage * 5},
    score: ${40 + stage * 30},
    family: FAMILIES.MONSTER,
    level: ${lv},
    str: 10,
    con: 10,
    dex: 10,
    max_mp: ${num(gjp * 0.8)},
    max_hp: ${bhp},
    prop: { gj: ${num(bgj)}, fy: ${num(bgj * 0.2)}, mz: ${num(bgj * 0.55)}, ds: ${num(bgj * 0.55)} }
});
this.skill_map(["unarmed", ${Math.min(120, 20 + stage * 15)}], ["dodge", ${Math.min(120, 20 + stage * 15)}], ["parry", ${Math.min(120, 20 + stage * 15)}]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#${bookId}", "book/book#${bookId2}", "eq/t${Math.min(12, stage)}/${wf}", "eq/t${Math.min(12, stage)}/wrist", "money/gold"];
`);
    npcs++;

    fs.writeFileSync(p.join(ROOT, 'area', 'xu', id + '.js'), `this.inherits(AREA);
this.set({
    id: "${id}",
    name: "${name}",
    desc: "${name}。${tagline || descs[no % descs.length]}这里的东西不好惹，来的人也不多。",
    score: ${50 + stage * 40},
    first: "${'xu/' + id + '/r0'}",
    is_show: true,
    is_copy: true,
    expend: ${10 + stage * 5},
    index: ${no},
    exp: ${300 + lv * 2},
    pot: ${300 + lv * 2},
    room_path: "xu/${id}/",
    ss_title: "${name}的过客"
});
this.lv = ${lv};
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
${mapEntries.join(',\n')}
];
this.drops = ["book/book#${bookId}", "eq/t${Math.min(12, stage)}/${wf}", "eq/t${Math.min(12, stage)}/cloth", "eq/t${Math.min(12, stage)}/shoes", "res/bone", "money/gold"];
`);
    areas++;
}
console.log('墟', areas, '房间', rooms, 'NPC', npcs);
