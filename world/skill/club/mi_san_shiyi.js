this.inherits(SKILL);
this.id = "mi_san_shiyi";
this.name = "三十一棍";
this.grade = 5;
this.type = SKILL_TYPES.SKILL;
this.desc = "军法是三十棍。第三十一棍，是给自己留的。";
this.upgrade = "";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N横过$W，压着风砸向$n的$l",
    "$N抡起$W，一路砸到底，落在$n的$l"
];
this.can_enables = ["club"];
this.learn_condition = {
    max_mp: 2000,
    skill: {
        club: 200
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 1.150 };
};
this.query_enable_prop = function (lv) {
    return {
        club: {
            gj: CURVE(lv) * 2.300,
            mz: CURVE(lv) * 1.265,
            bj_per: 5
        }
    };
};

this.pfm = {
    burst: {
        name: "压顶",
        distime: 9000,
        mp: 30,
        release_time: 0,
        weapon_type: WEAPON_TYPE.CLUB,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，三十一棍的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 2.10 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "三十一棍收式一击，无法招架，伤害约为平击的 2.1 倍。";
        }
    }
};

