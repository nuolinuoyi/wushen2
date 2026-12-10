this.inherits(SKILL);
this.id = "ba_zhuang";
this.name = "拔桩";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "拔比打难。打是往下使劲，拔要往上借。";
this.upgrade = "zhen_zhuang";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N横过$W，压着风砸向$n的$l",
    "$N抡起$W，一路砸到底，落在$n的$l"
];
this.can_enables = ["club"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        club: 10
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        club: {
            gj: CURVE(lv) * 1.150,
            mz: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

