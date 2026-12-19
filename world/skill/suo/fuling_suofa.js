/* 缚灵索法（绿·索法·缚灵）—— 索如活物，先缚其手，再问其命。 */
this.inherits(SKILL);
this.id = "fuling_suofa";
this.name = "缚灵索法";
this.grade = 1;
this.can_enables = ["whip"];
this.lianxi_level = 1;
this.desc = "观云渡一带的走方客常用的防身索法，后来被玄丘书院收进器阁。索法讲的是缠、绕、收：「缠腕」去的是对手的手，「绞缚」要的是对手的脚。";
this.xuanzhu_desc = "来历：渡口上的脚夫说，三碗亭的老板娘早年就是靠一根麻绳走南闯北的。";
this.query_enable_prop = function (lv) {
    return { whip: { mz: Math.round(lv * 1.0), gj: Math.round(lv * 0.8), ds: Math.round(lv * 0.5) } };
};
const C = WORLD.COMBAT;
this.pfm = {
    chanwan: {
        name: "缠腕",
        distime: 8000, mp: 25, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N长索一抖，索头绕了半个圈，径直缠向$n的手腕。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5500), attack_msg: "" });
            if (target.hp > 0) WORLD.XZ.debuff(target, "xz_chanwan", "缠腕", 6000, { mz_per: -15 }, "手腕被缠，命中下降");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "缠腕一击，命中后令目标6秒内命中下降15%。"; }
    },
    jiaofu: {
        name: "绞缚",
        distime: 12000, mp: 28, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N索随身转，$W在地上盘了个圈，猛地往怀里一收——$n脚下一紧，已是动弹不得。</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.85 + lv / 5500), attack_msg: "" });
            if (target.hp > 0 && me.random(100) < 42 + Math.floor(lv / 45)) {
                target.add_status({ id: "xz_busy", name: "绞缚", duration: 2800, is_busy: true, no_diff: true, override: 2, start_msg: "$n双腿被索缠紧，一时挣不脱身。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "缠腿一收，有较高几率令目标忙乱2.8秒。"; }
    }
};
