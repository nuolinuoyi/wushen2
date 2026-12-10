const fs = require('fs'), p = require('path');
const ROOT = '/home/user/Doubao/chats/9562151181432322/wushen2/world/skill';

// 每枢六阶：粗 0 / 正 1 / 精 2 / 秘 3 / 绝 4 / 天 5（无字录单独四条）
const D = [
    ['sword', 'sa_bu', '砂步', 0, '脚下先学会不陷。剑是从步里长出来的。'],
    ['sword', 'shi_sha', '拾砂式', 1, '三式都是从砂里拾东西来的：弯腰，伸手，拿住。练熟了，剑也这么走。'],
    ['sword', 'duan_liu', '断流十三剑', 2, '十三剑连着一口气使完，中间不留缝。断的不是人，是人的念头。'],
    ['sword', 'bai_xian', '白线', 3, '出手只剩一道白。看过的人都说像砂面上被风划开的一线。'],
    ['sword', 'duan_ying', '断影', 4, '剑落下的时候影还在原地。人先动，影后到。'],
    ['sword', 'yi_xian_tian', '一线天', 5, '抬头只看见一条缝。剑走的就是那条缝。'],

    ['blade', 'xue_sha', '削砂', 0, '刀口薄，砂面上一划就开。练的是手稳，不是力大。'],
    ['blade', 'sha_kou_dao', '砂口刀法', 1, '墟口那些守门人用的刀。不讲究，只讲究快。'],
    ['blade', 'luo_ao_zhan', '落坳斩', 2, '一刀从肩劈到胯。旧庙的墙上有一道这样的痕，很深。'],
    ['blade', 'yi_dao_hen', '一道痕', 3, '刀走完，人身上只留一道。多的没有。'],
    ['blade', 'duan_kou', '断口', 4, '刀砍进骨头会卡。这一式教你怎么不卡——砍完就抽。'],
    ['blade', 'sha_jin', '沙尽', 5, '一刀之后，砂停了。风也停了。'],

    ['staff', 'chuo_sha', '戳砂', 0, '枪尖戳进砂里，拔出来的时候砂会合上。练的就是这一下一拔。'],
    ['staff', 'jiu_zhuang', '旧桩式', 1, '坳口那根半埋的木桩，就是当年练枪用的。戳它，别戳空。'],
    ['staff', 'chang_ye', '长夜挑灯', 2, '夜里看不见，就照着灯芯那点光刺。刺的是光，中的人。'],
    ['staff', 'san_dian', '三点寒', 3, '三下，都在同一个地方。第一下试，第二下定，第三下收。'],
    ['staff', 'chuan_ye', '穿夜', 4, '夜里出手，看不见枪，只听见风被捅开的声音。'],
    ['staff', 'ding_xing', '钉星', 5, '一枪钉住天上那一点。星不动，人也不动。'],

    ['club', 'kang_sha', '扛砂', 0, '棍横在肩上，砂压下来，人就矮一寸。矮下去才稳。'],
    ['club', 'ya_sha', '压砂棍', 1, '棍子压下去，把砂压实。人也压实。'],
    ['club', 'men_shuan', '门闩式', 2, '客栈的门闩，横过来就是一棍。挡得住人才叫闩。'],
    ['club', 'chen_zhong', '沉钟', 3, '一棍落下去，声音像庙里的钟，闷，久。'],
    ['club', 'duan_men', '断门', 4, '门闩断了，门就开了。这一棍不为挡，为破。'],
    ['club', 'zhong_luo', '钟落', 5, '钟从梁上掉下来，落地的声音只响一次。'],

    ['whip', 'shuai_sha', '甩砂', 0, '鞭梢扫过砂面，带起一条线。线直了，鞭就直了。'],
    ['whip', 'chou_feng', '抽风', 1, '鞭子抽的不是人，是风。风断了，人就慢了。'],
    ['whip', 'juan_chen', '卷尘', 2, '一卷，尘土跟着走。眼睛一迷，鞭就到了。'],
    ['whip', 'fu_xing', '缚星索', 3, '把鞭当绳使。缠住的不是手脚，是退路。'],
    ['whip', 'duan_xian', '断线', 4, '一鞭下去，线断了。人还在原地，路没了。'],
    ['whip', 'fu_tian', '缚天', 5, '抬头看不见天。鞭子把它绕住了。'],

    ['unarmed', 'tui_sha', '推砂', 0, '掌心向前推，砂往两边走。推的是砂，练的是掌根。'],
    ['unarmed', 'kai_men', '开门拳', 1, '第一拳不为打人，为把门推开。门开了，后面才好走。'],
    ['unarmed', 'sui_sha', '碎砂掌', 2, '掌落下去，砂要碎。碎砂不难，难在掌不疼。'],
    ['unarmed', 'kong_shou', '空手', 3, '手上什么都没有。所以什么都能接。'],
    ['unarmed', 'lie_gu', '裂骨', 4, '掌落在骨头上，声音是脆的。脆的那一声之后，人才软。'],
    ['unarmed', 'kong_shan', '空山', 5, '山里没有回声。这一掌打出去，也没有。'],

    ['throwing', 'pao_sha', '抛砂', 0, '一把砂抛出去，看它落哪儿。落哪儿，手就往哪儿练。'],
    ['throwing', 'zhi_sha', '掷砂', 1, '一把砂撒出去，先迷眼，再递东西。'],
    ['throwing', 'san_dian_yu', '三点雨', 2, '三枚一起走，落点像下雨。躲得过一滴，躲不过三滴。'],
    ['throwing', 'wu_sheng', '无声钉', 3, '出手没有声音。听见的时候，已经在身上了。'],
    ['throwing', 'duan_sheng', '断声', 4, '钉进肉里，声音才到。中间那一段，是空的。'],
    ['throwing', 'man_tian', '满天', 5, '一扬手，天上全是。躲无可躲。'],

    ['dodge', 'nuo_bu', '挪步', 0, '不跑，只挪。挪半步，力就落空。'],
    ['dodge', 'cai_sha', '踩砂', 1, '砂上走路不陷，靠的是脚底那点轻。'],
    ['dodge', 'sui_feng', '随风', 2, '风往哪走，人往哪走。风停，人也停。'],
    ['dodge', 'ying_bu_liu', '影不留', 3, '人走了，影子还留在原地。看影子的人，就慢了半拍。'],
    ['dodge', 'wu_ying', '无影', 4, '连影子都不留。站在那儿的人，会怀疑自己看错了。'],
    ['dodge', 'feng_jin', '风尽', 5, '风走完了，人还在。风到不了的地方，人也到。'],

    ['parry', 'tai_shou', '抬手', 0, '抬手不是挡，是把来路抬高一点。高一点，就过去了。'],
    ['parry', 'ban_shi', '半式', 1, '只学半式。半式够挡，全式太慢。'],
    ['parry', 'rang_shou', '让手', 2, '把手让开，力就落空。让不是退。'],
    ['parry', 'bu_dong', '不动', 3, '不动如山。山不挡风，风自己绕。'],
    ['parry', 'duan_shou', '断手', 4, '接住之后不松。对方的力，从这里断。'],
    ['parry', 'shan_zhi', '山止', 5, '山停在那儿，什么都不做。什么都过不去。'],

    ['force', 'xi_sha', '吸砂', 0, '一口气吸进去，砂从鼻子里出来。练的是气走的路。'],
    ['force', 'tu_na', '吐纳', 1, '吸三口，吐两口。多的那口，存着。'],
    ['force', 'chang_xi', '长息', 2, '一口气走完一条长街。走到头，气还没尽。'],
    ['force', 'xing_chen', '星沉', 3, '气沉下去，像星落进砂里。落得越深，起得越猛。'],
    ['force', 'duan_xi', '断息', 4, '气断在胸口，人反而更静。静下来才看得清。'],
    ['force', 'xing_mie', '星灭', 5, '星灭了，天还亮着。气散了，人还站着。'],

    ['bite', 'mo_ya', '磨牙', 0, '牙磨在砂上，声音难听。难听才记得住。'],
    ['bite', 'nie_sha', '啮砂', 1, '牙咬住砂，练的是不松口。'],
    ['bite', 'yao_gu', '咬骨', 2, '咬住就不放。骨头比肉硬，也比肉记得久。'],
    ['bite', 'tun_guang', '吞光', 3, '一口吞掉眼前的光。黑下来的一瞬，谁也看不清谁。'],
    ['bite', 'duan_hou', '断喉', 4, '一口下去，声音就没了。剩下的只有风。'],
    ['bite', 'tun_ye', '吞夜', 5, '把夜吞下去。吞完，天就亮了。'],

    ['sword', 'wuzi_bai', '无字·白', 6, '书上没有字。翻到最后，只有一片白。看懂了白，剑就成了。'],
    ['blade', 'wuzi_hen', '无字·痕', 6, '没有招式，只有一道痕。痕在哪里，刀就在哪里。'],
    ['unarmed', 'wuzi_kong', '无字·空', 6, '拳到最后是空的。空里头没有东西，所以什么都能装。'],
    ['force', 'wuzi_xi', '无字·息', 6, '气到最后也没有了。没有气的人，谁都打不动。']
];

const P = {
    sword: { w: 'WEAPON_TYPE.SWORD', k: 'sword' },
    blade: { w: 'WEAPON_TYPE.BLADE', k: 'blade' },
    staff: { w: 'WEAPON_TYPE.STAFF', k: 'staff' },
    club: { w: 'WEAPON_TYPE.CLUB', k: 'club' },
    whip: { w: 'WEAPON_TYPE.WHIP', k: 'whip' },
    unarmed: { w: '', k: 'unarmed' },
    throwing: { w: 'WEAPON_TYPE.THROWING', k: 'throwing' },
    dodge: { w: 'WEAPON_TYPE.NONE', k: 'dodge' },
    parry: { w: 'WEAPON_TYPE.NONE', k: 'parry' },
    force: { w: 'WEAPON_TYPE.NONE', k: 'force' },
    bite: { w: 'WEAPON_TYPE.NONE', k: 'bite' }
};
const KEY = { sword: 'gj', blade: 'gj', staff: 'gj', club: 'gj', whip: 'gj', unarmed: 'gj', throwing: 'gj', dodge: 'ds', parry: 'zj', force: 'max_mp', bite: 'gj' };
const KPER = { sword: 'mz', blade: 'mz', staff: 'mz', club: 'mz', whip: 'mz', unarmed: 'mz', throwing: 'mz', dodge: 'mz', parry: 'fy', force: 'gj', bite: 'mz' };

const COEF = { 0: 0.55, 1: 0.85, 2: 1.15, 3: 1.5, 4: 1.9, 5: 2.3, 6: 2.8 };
const COND = { 0: 0, 1: 1, 2: 10, 3: 30, 4: 80, 5: 200, 6: 500 };
const MP = { 0: 0, 1: 30, 2: 120, 3: 300, 4: 800, 5: 2000, 6: 5000 };

const ACT = {
    sword: ['$N把$W横在身前，脚下不丁不八，照着$n的$l递过去', '$N侧身，$W顺着砂面滑出去，落在$n的$l'],
    blade: ['$N一刀从肩上落下来，砍向$n的$l', '$N压腕，$W贴着砂面削过去，抹向$n的$l'],
    staff: ['$N把$W端平，直直戳向$n的$l', '$N抖了一下腕，$W像蛇一样钻向$n的$l'],
    club: ['$N横过$W，压着风砸向$n的$l', '$N抡起$W，一路砸到底，落在$n的$l'],
    whip: ['$N手腕一抖，$W抽在半空，末梢落在$n的$l', '$N绕了一圈，$W从背后卷向$n的$l'],
    unarmed: ['$N上前半步，一掌推向$n的$l', '$N沉肘，拳从下往上打在$n的$l'],
    throwing: ['$N抬手，几点东西扑向$n的$l', '$N袖口一翻，暗光直奔$n的$l'],
    dodge: ['$N脚下一错，人已经不在原处，$n打了个空', '$N顺着风让开半步，$n的力落了空'],
    parry: ['$N抬手一引，把$n的劲卸到一边', '$N架子不动，$n这一下撞在$W上，滑开了'],
    force: ['$N气息一沉，掌上裹着一层闷劲，压向$n的$l', '$N吐出一口长气，气随掌走，撞向$n的$l'],
    bite: ['$N低头一咬，牙齿扣住$n的$l', '$N扑上去，一口咬在$n的$l']
};
const PFM = {
    sword: '一线', blade: '断口', staff: '定寒', club: '压顶', whip: '缠尾', unarmed: '空手夺',
    throwing: '落雨', dodge: '残影', parry: '不移', force: '沉星', bite: '吞影'
};

// 支脉（旁门）从 skill_data.js 读；每条线内部自成一套进阶
const EXTRA = require('./skill_data.js');
const GROUPS = [];
for (const [b, id, name, g, desc] of D) {
    let grp = GROUPS.find(x => x.base === b && x.men === '');
    if (!grp) { grp = { base: b, men: '', items: [] }; GROUPS.push(grp); }
    grp.items.push({ b, id, name, g, desc });
}
for (const line of EXTRA) {
    const [b, men, id, name, g, desc] = line.split('|');
    let grp = GROUPS.find(x => x.base === b && x.men === men);
    if (!grp) { grp = { base: b, men: men, items: [] }; GROUPS.push(grp); }
    grp.items.push({ b, id, name, g: parseInt(g), desc });
}

// 每条线（主脉一条、每条支脉一条）内部按阶排好，逐个接上下一阶
const NEXT = {};
for (const grp of GROUPS) {
    const items = grp.items.slice().sort((x, y) => x.g - y.g);
    for (let i = 0; i < items.length; i++) {
        const k = items[i].b + '|' + (grp.men || '') + '|' + items[i].g;
        NEXT[k] = items[i + 1] ? items[i + 1].id : '';
    }
}

// 顺便把「武枢 -> 各门 -> 各阶 id」导成索引，墟的掉落表直接读它，免得两处手抄走样
const INDEX = {};
for (const grp of GROUPS) {
    INDEX[grp.base] = INDEX[grp.base] || [];
    const items = grp.items.slice().sort((x, y) => x.g - y.g);
    INDEX[grp.base].push({ men: grp.men || '主脉', items: items.map(x => x.id) });
}

// 先把上一版生成的录删掉，否则改了 id 之后旧文件会留在盘上，撞 id 撞 upgrade
for (const dir of fs.readdirSync(ROOT)) {
    if (dir === 'base') continue; // base 是十一个武枢，不动
    const full = p.join(ROOT, dir);
    if (!fs.statSync(full).isDirectory()) continue;
    for (const f of fs.readdirSync(full)) if (f.endsWith('.js')) fs.unlinkSync(p.join(full, f));
}

let n = 0;
for (const grp of GROUPS) for (const it of grp.items) {
    const { b, id, name, g, desc } = it;
    const upId = NEXT[b + '|' + (grp.men || '') + '|' + g] || '';
    const dir = p.join(ROOT, b); fs.mkdirSync(dir, { recursive: true });
    const info = P[b];
    const coef = COEF[g];
    const wline = info.w ? `        weapon_type: ${info.w},\n` : '';
    const pfm = g >= 3 ? `
this.pfm = {
    burst: {
        name: "${PFM[b]}",
        distime: 9000,
        mp: ${10 + g * 4},
        release_time: 0,
${wline}        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，${name}的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * ${(1.5 + g * 0.12).toFixed(2)} + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "${name}收式一击，无法招架，伤害约为平击的 ${(1.5 + g * 0.12).toFixed(1)} 倍。";
        }
    }
};
` : `// 这一录没有独立绝招，靠熟。
`;
    const content = `this.inherits(SKILL);
this.id = "${id}";
this.name = "${name}";
this.grade = ${g};
this.type = SKILL_TYPES.SKILL;
this.desc = "${desc}";
this.upgrade = "${upId}";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "${ACT[b][0]}",
    "${ACT[b][1]}"
];
this.can_enables = ["${info.k}"];
this.learn_condition = {
    max_mp: ${MP[g]},
    skill: {
        ${info.k}: ${COND[g]}
    }
};
this.query_prop = function (lv) {
    return { ${KEY[b]}: CURVE(lv) * ${(coef * 0.5).toFixed(3)} };
};
this.query_enable_prop = function (lv) {
    return {
        ${info.k}: {
            ${KEY[b]}: CURVE(lv) * ${coef.toFixed(3)},
            ${KPER[b]}: CURVE(lv) * ${(coef * 0.55).toFixed(3)}${g >= 3 ? `,\n            bj_per: ${g}` : ""}
        }
    };
};
${pfm}
`;
    fs.writeFileSync(p.join(dir, id + '.js'), content);
    n++;
}
fs.writeFileSync(p.join(__dirname, 'skill_index.json'), JSON.stringify(INDEX, null, 2));
console.log('生成', n, '本，武枢', Object.keys(INDEX).length, '个');
