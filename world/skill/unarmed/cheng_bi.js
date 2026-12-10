this.inherits(SKILL);
this.id = "cheng_bi";
this.name = "撑壁";
this.grade = 3;
this.type = SKILL_TYPES.SKILL;
this.desc = "两面墙夹着，撑住就不掉。撑不住的人，掉到底。";
this.upgrade = "luo_zhang";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N上前半步，一掌推向$n的$l",
    "$N沉肘，拳从下往上打在$n的$l"
];
this.can_enables = ["unarmed"];
this.learn_condition = {
    max_mp: 300,
    skill: {
        unarmed: 30
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.750 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: CURVE(lv) * 1.500,
            mz: CURVE(lv) * 0.825,
            bj_per: 3
        }
    };
};

this.pfm = {
    burst: {
        name: "空手夺",
        distime: 9000,
        mp: 22,
        release_time: 0,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N气息一变，撑壁的最后一式出手了。</hiy>", target);
            me.do_attack({ target: target, gj: me.gj * 1.86 + lv, mz: me.mz + lv, no_parry: true });
            me.end_attack(target);
        },
        query_desc: function (me, lv) {
            return "撑壁收式一击，无法招架，伤害约为平击的 1.9 倍。";
        }
    }
};

