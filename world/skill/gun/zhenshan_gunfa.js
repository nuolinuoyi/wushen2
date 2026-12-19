/* 镇山棍法（绿·棍法·镇山）—— 一棍在手，山也镇得住，人也扫得开。 */
this.inherits(SKILL);
this.id = "zhenshan_gunfa";
this.name = "镇山棍法";
this.grade = 1;
this.can_enables = ["club"];
this.lianxi_level = 1;
this.desc = "赤梧山看山弟子人人会的一路棍法。扫叶一式扫开近身的野物，镇顶一式当头压下，叫对手半晌回不过神。";
this.xuanzhu_desc = "来历：早年间赤梧山还没有山门，只有一根插在石缝里的铁棍和守棍的老汉；后人都说，那根棍就是山门。";
this.query_enable_prop = function (lv) {
    return { club: { zj: Math.round(lv * 0.9), fy: Math.round(lv * 0.7), gj: Math.round(lv * 0.7) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    saoye: {
        name: "扫叶",
        distime: 8000, mp: 25, release_time: 600,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N棍走平圆，$W贴着地面一路扫出去，落叶与浮尘一齐卷起，两个敌影尽在棍风里。</hiy>", target);
            for (let e of WORLD.XZ.enemies(me, 2)) {
                if (e.hp <= 0) continue;
                C.hit(me, e, { gj: me.gj * (0.85 + lv / 5000), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "横棍扫地，同时扫击两名敌人。"; }
    },
    zhending: {
        name: "镇顶",
        distime: 10000, mp: 25, release_time: 700,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiy>$N纵身而起，$W高举过顶，挟着镇山之势朝$n的天灵盖压了下来。</hiy>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + lv / 5000), attack_msg: "" });
            if (target.hp > 0 && me.random(100) < 40 + Math.floor(lv / 50)) {
                target.add_status({ id: "xz_busy", name: "镇顶", duration: 2500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被一棍压在肩上，半身发麻，一时动弹不得。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "当头一棍，较高概率令对手忙乱2.5秒。"; }
    }
};
