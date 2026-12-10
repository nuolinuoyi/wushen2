this.inherits(SKILL);
this.id = "jin_yi_cun";
this.name = "紧一寸";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "一寸一寸收紧。快收会断，慢収会松。";
this.upgrade = "duan_si";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N手腕一抖，$W抽在半空，末梢落在$n的$l",
    "$N绕了一圈，$W从背后卷向$n的$l"
];
this.can_enables = ["whip"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        whip: 30
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        whip: {
            gj: CURVE(lv) * 1.500,
            mz: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "缠尾",
        distime: 9000,
        mp: 22,
        release_time: 0,
        weapon_type: WEAPON_TYPE.WHIP,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，紧一寸的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "紧一寸收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

