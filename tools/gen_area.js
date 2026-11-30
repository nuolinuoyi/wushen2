const fs = require('fs'), p = require('path');
const ROOT = '/home/user/Doubao/chats/9562151181432322/wushen2/world';

const S = lv => Math.pow(1.75, lv / 500);

// # | 墟名 | 阶 | 录阶门槛 | 房间数 | 首领 | 核心掉落（枢位, 阶）
const XU = [
    [1, '落砂坳', 0, 0, 3, '砂背兽', 'sword,0'],
    [2, '枯井巷', 0, 50, 4, '井底人', 'unarmed,0'],
    [3, '断桥', 0, 120, 3, '桥鬼', 'blade,0'],
    [4, '旧仓', 0, 200, 4, '仓守', 'club,0'],
    [5, '矾楼地窖', 1, 500, 5, '账房先生', 'sword,1'],
    [6, '灰塔一层', 1, 600, 5, '苦修者', 'force,1'],
    [7, '长御营', 1, 700, 5, '都尉', 'staff,1'],
    [8, '落雁渡', 1, 850, 4, '马贼头', 'dodge,1'],
    [9, '空渡桥下', 2, 1000, 6, '拾武人', 'unarmed,2'],
    [10, '无声巷', 2, 1100, 5, '影', 'throwing,2'],
    [11, '砂下城', 2, 1250, 6, '城相', 'parry,2'],
    [12, '铁鸦巢', 2, 1400, 5, '鸦母', 'whip,2'],
    [13, '长御旧垒', 3, 1500, 7, '老将', 'staff,3'],
    [14, '灰塔三层', 3, 1650, 6, '缄默者', 'bite,3'],
    [15, '落雁马场', 3, 1800, 6, '驯马人', 'blade,3'],
    [16, '无声镜厅', 3, 1950, 6, '双影', 'throwing,3'],
    [17, '矾楼金库', 4, 2000, 8, '大掌柜', 'sword,4'],
    [18, '砂海', 4, 2150, 7, '砂王', 'blade,4'],
    [19, '空渡废寺', 4, 2300, 7, '无面僧', 'force,4'],
    [20, '灰塔深井', 4, 2450, 7, '井主', 'unarmed,4'],
    [21, '长御烽台', 5, 2500, 8, '烽帅', 'staff,5'],
    [22, '无声钟楼', 5, 2650, 7, '敲钟人', 'throwing,5'],
    [23, '落雁断崖', 5, 2800, 7, '崖主', 'dodge,5'],
    [24, '矾楼天台', 5, 2950, 8, '楼主影', 'sword,5'],
    [25, '砂底墓', 6, 3000, 9, '墓主', 'force,6'],
    [26, '九垠裂隙', 6, 3150, 8, '裂隙兽', 'sword,6'],
    [27, '空渡旧港', 6, 3300, 8, '港督', 'whip,6'],
    [28, '灰塔塔顶', 6, 3450, 9, '塔主', 'bite,6'],
    [29, '沉城', 7, 3500, 10, '城骸', 'blade,6'],
    [30, '无声墓园', 7, 3650, 8, '送葬者', 'throwing,6'],
    [31, '长御皇陵', 7, 3800, 10, '守陵将', 'staff,6'],
    [32, '落雁风场', 7, 3950, 9, '风主', 'dodge,6'],
    [33, '矾楼浮船', 8, 4000, 10, '船主', 'sword,6'],
    [34, '砂眼', 8, 4150, 9, '眼兽', 'unarmed,6'],
    [35, '空渡天梯', 8, 4300, 10, '梯守', 'parry,6'],
    [36, '灰塔无光层', 8, 4450, 9, '无光者', 'force,6'],
    [37, '长御天关', 9, 4500, 11, '关主', 'staff,6'],
    [38, '无声王座', 9, 4650, 10, '王座影', 'throwing,6'],
    [39, '落雁绝壁', 9, 4800, 10, '绝壁主', 'blade,6'],
    [40, '砂海尽头', 9, 4950, 10, '尽头', 'sword,6'],
    [41, '九垠之心', 10, 5000, 12, '心兽', 'force,6'],
    [42, '灰塔之巅', 11, 5500, 12, '塔魂', 'unarmed,6'],
    [43, '长御最后城', 11, 5750, 12, '末帝影', 'staff,6'],
    [44, '无字墟', 12, 6000, 12, '无字', 'sword,6']
];

const BOOK = {
    sword: ['sa_bu', 'shi_sha', 'duan_liu', 'bai_xian', 'duan_ying', 'yi_xian_tian', 'wuzi_bai'],
    blade: ['xue_sha', 'sha_kou_dao', 'luo_ao_zhan', 'yi_dao_hen', 'duan_kou', 'sha_jin', 'wuzi_hen'],
    staff: ['chuo_sha', 'jiu_zhuang', 'chang_ye', 'san_dian', 'chuan_ye', 'ding_xing', 'ding_xing'],
    club: ['kang_sha', 'ya_sha', 'men_shuan', 'chen_zhong', 'duan_men', 'zhong_luo', 'zhong_luo'],
    whip: ['shuai_sha', 'chou_feng', 'juan_chen', 'fu_xing', 'duan_xian', 'fu_tian', 'fu_tian'],
    unarmed: ['tui_sha', 'kai_men', 'sui_sha', 'kong_shou', 'lie_gu', 'kong_shan', 'wuzi_kong'],
    throwing: ['pao_sha', 'zhi_sha', 'san_dian_yu', 'wu_sheng', 'duan_sheng', 'man_tian', 'man_tian'],
    dodge: ['nuo_bu', 'cai_sha', 'sui_feng', 'ying_bu_liu', 'wu_ying', 'feng_jin', 'feng_jin'],
    parry: ['tai_shou', 'ban_shi', 'rang_shou', 'bu_dong', 'duan_shou', 'shan_zhi', 'shan_zhi'],
    force: ['xi_sha', 'tu_na', 'chang_xi', 'xing_chen', 'duan_xi', 'xing_mie', 'wuzi_xi'],
    bite: ['mo_ya', 'nie_sha', 'yao_gu', 'tun_guang', 'duan_hou', 'tun_ye', 'tun_ye']
};

const DESC = [
    '风在这里拐了个弯，砂面上留着一道回旋的印。',
    '脚下的砂是湿的，踩下去有一个不响的坑。',
    '墙只剩半人高，剩下的部分埋在砂里。',
    '有铁的味道，很淡，像很久以前的兵器化在这里。',
    '光从上面漏下来，落在地上是一条一条的。',
    '很静。静得能听见砂在往下走。'
];
const MUDS = ['怪', '兽', '影', '人'];

function num(v) {
    return Math.round(v).toString();
}

let areas = 0, rooms = 0, npcs = 0;
for (const [no, name, stage, lv, roomCount, bossName, dropRef] of XU) {
    if (no === 1) continue; // 落砂坳是手写的样板，不覆盖
    const id = 'xu_' + String(no).padStart(2, '0');
    const dir = p.join(ROOT, 'map', 'xu', id);
    fs.mkdirSync(dir, { recursive: true });
    fs.mkdirSync(p.join(ROOT, 'npc', 'xu', id), { recursive: true });
    fs.mkdirSync(p.join(ROOT, 'area', 'xu'), { recursive: true });

    const gjp = 50 * S(lv);
    const [dropBase, dropGrade] = dropRef.split(',');
    const bookId = BOOK[dropBase][parseInt(dropGrade)];
    const mapEntries = [];

    for (let i = 0; i < roomCount; i++) {
        const rid = 'xu/' + id + '/r' + i;
        const rname = (i === 0 ? '入口' : i === roomCount - 1 ? '深处' : '第' + (i + 1) + '层');
        const exits = [];
        if (i > 0) exits.push('south: "' + 'xu/' + id + '/r' + (i - 1) + '"');
        if (i < roomCount - 1) exits.push('north: "' + 'xu/' + id + '/r' + (i + 1) + '"');
        const isLast = i === roomCount - 1;
        const objLine = i === 0 ? `this.set_obj(["money/gold", 1]);\n` : '';

        fs.writeFileSync(p.join(dir, 'r' + i + '.js'), `this.inherits(ROOM);
this.name = "${name}·${rname}";
this.desc = "${name}，${rname}。${DESC[i % DESC.length]}";
this.exits = { ${exits.join(', ')} };
${isLast ? `this.set_npc("xu/${id}/boss");` : `this.set_npc("xu/${id}/m${(i % 3)}");`}
${objLine}`);
        rooms++;

        mapEntries.push(`    { n: "${rname}", id: "${rid}", p: [0, ${-i}], exits: [${i > 0 ? '"s"' : ''}${i > 0 && i < roomCount - 1 ? ',' : ''}${i < roomCount - 1 ? '"n"' : ''}] }`);
    }

    // 三种普通怪 + 一个首领
    for (let k = 0; k < 3; k++) {
        const gj = gjp * (0.2 + k * 0.006);
        const hp = Math.round(gjp * (10 + k * 2));
        fs.writeFileSync(p.join(ROOT, 'npc', 'xu', id, 'm' + k + '.js'), `this.inherits(NPC);
this.set({
    name: "${{0:'游荡的怪',1:'守路的兽',2:'伏在暗处的东西'}[k]}",
    desc: "${name}里常见的东西。${k % 2 ? '它不主动，但你走近就动了。' : '它一直在动，像被风推着。'}",
    title: "${name}",
    gender: 0,
    age: ${10 + k},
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
this.skill_map(["unarmed", ${Math.min(60, 10 + stage * 10)}], ["dodge", ${Math.min(60, 10 + stage * 10)}], ["parry", ${Math.min(60, 10 + stage * 10)}]);
this.drop_list = ["res/bone", "money/gold"];
`);
        npcs++;
    }

    const bgj = gjp * 0.23, bhp = Math.round(gjp * 34);
    fs.writeFileSync(p.join(ROOT, 'npc', 'xu', id, 'boss.js'), `this.inherits(NPC);
this.set({
    name: "${bossName}",
    desc: "守在${name}最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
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
this.set_objects(["eq/t${Math.min(12, stage)}/cloth", 1, 1]);
this.drop_list = ["book/book#${bookId}", "eq/t${Math.min(12, stage)}/jian", "eq/t${Math.min(12, stage)}/wrist", "money/gold"];
`);
    npcs++;

    fs.writeFileSync(p.join(ROOT, 'area', 'xu', id + '.js'), `this.inherits(AREA);
this.set({
    id: "${id}",
    name: "${name}",
    desc: "${name}。${DESC[stage % DESC.length]}这里的东西不好惹，来的人也不多。",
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
this.map = [
${mapEntries.join(',\n')}
];
this.drops = ["book/book#${bookId}", "eq/t${Math.min(12, stage)}/jian", "eq/t${Math.min(12, stage)}/cloth", "res/bone", "money/gold"];
`);
    areas++;
}
console.log('墟', areas, '房间', rooms, 'NPC', npcs);
