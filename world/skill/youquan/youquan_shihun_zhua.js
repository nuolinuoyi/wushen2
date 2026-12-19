/* 幽泉噬魂爪（蓝·拳掌·噬魂）—— 爪上带魂毒，一爪下去，魂都要被啃掉一层。 */
this.inherits(SKILL);
this.id = "youquan_shihun_zhua";
this.name = "幽泉噬魂爪";
this.grade = 2;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "阴风爪的进境。爪上不再只有阴风，还附着了渊底沉积的「蚀魂」之毒——毒不深，却最磨人，每几个呼吸便咬一口元气；「百鬼夜行」一开，百道爪影从不同方向扑上去，对手连该招架哪一只都不知道。";
this.xuanzhu_desc = "来历：幽泉教老人们在渊底听见过许多声音，说那是被蚀魂毒咬死的冤魂还在夜里行走。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 1.8), mz: Math.round(lv * 1.1), str: Math.round(lv * 0.2) } };
};
const C = WORLD.COMBAT;
function shihun(me, target, lv) {
    if (!target || target.hp <= 0) return;
    C.dot(target, me, {
        id: "poison", name: "蚀魂", every: 4000, count: 4, downside: true, no_diff: true,
        dmg: function () { return Math.round(me.gj * 0.3 + lv * 0.8); },
        prop: { gj_per: -4, mz_per: -3 }, desc: "蚀魂之毒：持续掉血并削弱攻命",
        tick_msg: "<hir>$N识海一阵刺痛，蚀魂之毒又攻了一回心。</hir>"
    });
}
this.pfm = {
    shihun: {
        name: "蚀魂",
        distime: 9000, mp: 42, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hir>$N五指如钩，爪尖泛着幽幽的青光，一爪按进$n的$l——爪上蚀魂之毒顺着血口就钻了进去。</hir>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5000), attack_msg: "" });
            shihun(me, target, lv);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "一爪种毒：命中后附加【蚀魂】（4次持续伤害，并降低攻击与命中）。"; }
    },
    baigui: {
        name: "百鬼夜行",
        distime: 13000, mp: 70, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            let times = 3 + me.random(3);
            me.send_room("<hiz>$N身形一矮，身后忽然窜出漫天爪影——有的扑左，有的咬右，有的兜头盖脸，仿佛百鬼夜行，齐齐向$n扑去！</hiz>", target);
            for (let i = 0; i < times && target.hp > 0; i++) {
                C.hit(me, target, { gj: me.gj * (0.48 + lv / 7000), attack_msg: "" });
            }
            if (me.random(100) < 45) shihun(me, target, lv);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "随机3至5爪齐出，并有一定几率种下【蚀魂】。"; }
    }
};
