this.inherits(SKILL);
this.id = "yi_ji_ding_geng";
this.name = "一击定更";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "一棍下去，更次定了。定下来的事，不再改。";
this.upgrade = "geng_jin";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N横过$W，压着风砸向$n的$l",
    "$N抡起$W，一路砸到底，落在$n的$l"
];
this.can_enables = ["club"];
this.learn_condition = {
    max_mp: 800,
    skill: {
        club: 80
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.950 };
};
this.query_enable_prop = function (lv) {
    return {
        club: {
            gj: CURVE(lv) * 1.900,
            mz: CURVE(lv) * 1.045,
            bj_per: 4
        }
    };
};

this.pfm = {
    burst: {
        name: "压顶",
        distime: 9000,
        mp: 26,
        release_time: 0,
        weapon_type: WEAPON_TYPE.CLUB,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，一击定更的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "一击定更收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

