this.inherits(SKILL);
this.id = "ding_shi";
this.name = "顶石";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "石往下压，手往上顶。顶住的人，腰是直的。";
this.upgrade = "luo_shi_t";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N上前半步，一掌推向$n的$l",
    "$N沉肘，拳从下往上打在$n的$l"
];
this.can_enables = ["unarmed"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        unarmed: 10
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: CURVE(lv) * 1.150,
            mz: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

