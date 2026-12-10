this.inherits(SKILL);
this.id = "kou_feng";
this.name = "扣缝";
this.grade = 0;
this.type = SKILL_TYPES.SKILL;
this.desc = "手指扣住砖缝，整个人挂在墙上。挂久了，手就不是自己的了。";
this.upgrade = "jie_li";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N上前半步，一掌推向$n的$l",
    "$N沉肘，拳从下往上打在$n的$l"
];
this.can_enables = ["unarmed"];
this.learn_condition = {
    max_mp: 0,
    skill: {
        unarmed: 0
    }
};
this.query_prop = function (lv) {
    return { gj: CURVE(lv) * 0.275 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: CURVE(lv) * 0.550,
            mz: CURVE(lv) * 0.303
        }
    };
};
// 这一录没有独立绝招，靠熟。

