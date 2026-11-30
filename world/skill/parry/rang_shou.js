this.inherits(SKILL);
this.id = "rang_shou";
this.name = "让手";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "把手让开，力就落空。让不是退。";
this.upgrade = "bu_dong";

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
    return { zj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: lv * 1.4,
            fy: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

