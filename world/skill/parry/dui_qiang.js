this.inherits(SKILL);
this.id = "dui_qiang";
this.name = "堆墙";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "墙塌了一角，先拿石头堆上。堆不住，人就露出来。";
this.upgrade = "qiang_jin_qiang";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手一引，把$n的劲卸到一边",
    "$N架子不动，$n这一下撞在$W上，滑开了"
];
this.can_enables = ["parry"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        parry: 10
    }
};
this.query_prop = function (lv) {
    return { zj: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: CURVE(lv) * 1.150,
            fy: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

