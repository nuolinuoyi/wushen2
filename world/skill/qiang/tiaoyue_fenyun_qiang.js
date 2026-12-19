/* 挑月分云枪（蓝·枪法·分云）—— 枪尖微微往上一挑，夜云便朝两边让开，露出一弯月。 */
this.inherits(SKILL);
this.id = "tiaoyue_fenyun_qiang";
this.name = "挑月分云枪";
this.grade = 2;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.desc = "渡虚渡口守夜人传下的枪法，走的是「挑」与「分」两路劲。夜里雾重，枪尖朝上一挑，仿佛能把头顶的云挑开一道缝；逢到敌手架势严实，便用枪杆自下而上一分，硬生生把对方的门户拨出一条空档来。招式朴素，却极善在僵持里找那一线破绽。";
this.xuanzhu_desc = "来历：渡口值夜的老更夫说，起雾的夜里把枪朝上一挑，雾真的会散开一小块，也不知是真是假。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 2.5), mz: Math.round(lv * 1.3), bj_per: Math.floor(lv / 110) } };
};
const C = WORLD.COMBAT;
const FENG = "云缝：每层使「拨云」威力提升，上限2层";
this.pfm = {
    tiaoyue: {
        name: "挑月",
        distime: 7000, mp: 30, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N枪尾点地，枪尖自下而上轻轻一挑，恰似挑开一层夜云去够那弯月亮——「挑月」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.85 + lv / 5600), attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.mark(target, "yunfeng", "云缝", 2, FENG);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "自下而上挑击一次，并在目标门户上拨开 1 道【云缝】（上限2层，每层令「拨云」威力 +28%）。"; }
    },
    boyun: {
        name: "拨云",
        distime: 13000, mp: 50, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "yunfeng");
            if (n < 1) { me.notify("对方门户未开，无云可拨。"); return false; }
            C.take(target, "yunfeng");
            me.send_room("<hic>$N枪杆横着一拨，正中$n护身架势的关窍，那严严实实的门户竟被这一杆分开了大半边——「拨云」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + n * 0.28 + lv / 4800), no_parry: true, attack_msg: "" });
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标有【云缝】：耗尽全部云缝（上限2层），每层 +28% 威力并无视招架。"; }
    }
};
