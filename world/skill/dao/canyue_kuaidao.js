/* 残月快刀（绿·刀法·残月）—— 刀快，快过对手眨眼的那一下。 */
this.inherits(SKILL);
this.id = "canyue_kuaidao";
this.name = "残月快刀";
this.grade = 1;
this.can_enables = ["blade"];
this.lianxi_level = 1;
this.desc = "江湖刀客流传的快刀路数，刀走弧线如残月。出手极快，专拣对手咽喉、腕脉这些见血的去处。";
this.xuanzhu_desc = "来历：听说是某位落魄刀客在渡口赌输了刀，只留下一句「快一寸，活一条命」。";
this.query_enable_prop = function (lv) {
    return { blade: { mz: Math.round(lv * 1.1), gj: Math.round(lv * 0.9), bj_per: Math.floor(lv / 60), gjsd: Math.round(lv * 2) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    mohou: {
        name: "抹喉",
        distime: 6000, mp: 20, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N脚下一滑，$W贴着$n的喉间无声掠过，刀光薄得像一弯残月。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 6000), mz: me.mz * 1.2, attack_msg: "",
                cirt: function (t, part, bj) { return Math.random() * 100 < 55 + bj; } });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "贴喉快刀，命中提升且暴击率大幅提高。"; }
    },
    lianhuan: {
        name: "连环斩",
        distime: 9000, mp: 25, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N刀光一旋，一斩未歇二斩又至，两弯残月首尾相衔，绞向$n。</hic>", target);
            C.hits(me, target, 2, function (i) { return { gj: me.gj * (0.68 + lv / 6000), attack_msg: "" }; });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "快刀二连斩。"; }
    }
};
