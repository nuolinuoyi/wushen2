this.inherits(SKILL);
this.id = "lan_lu";
this.name = "拦路";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "棍横在路上，人就过不去。过不去的人，会开口。";
this.upgrade = "yi_ji_ding_geng";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N横过$W，压着风砸向$n的$l",
    "$N抡起$W，一路砸到底，落在$n的$l"
];
this.can_enables = ["club"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        club: 30
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        club: {
            gj: CURVE(lv) * 1.500,
            mz: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "压顶",
        distime: 9000,
        mp: 22,
        release_time: 0,
        weapon_type: WEAPON_TYPE.CLUB,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，拦路的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "拦路收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

