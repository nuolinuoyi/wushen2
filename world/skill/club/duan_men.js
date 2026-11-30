this.inherits(SKILL);
this.id = "duan_men";
this.name = "断门";
this.grade = 4;
this.type = SKILL_TYPES.SKILL;
this.desc = "门闩断了，门就开了。这一棍不为挡，为破。";
this.upgrade = "zhong_luo";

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
            me.send_room("<hiy>$N气息一变，断门的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.98 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "断门收式一击，无法招架，伤害约为平击的 2.0 倍。";
        }
    }
};

