this.inherits(SKILL);
this.id = "ban_shi";
this.name = "半式";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "只学半式。半式够挡，全式太慢。";
this.upgrade = "rang_shou";

this.attack_actions = [
    "$N抬手一引，把$n的劲卸到一边",
    "$N架子不动，$n这一下撞在$W上，滑开了"
];
this.can_enables = ["parry"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        parry: 1
    }
};
this.query_prop = function (lv) {
    return { zj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: lv * 0.8,
            fy: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

