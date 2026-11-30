this.inherits(SKILL);
this.id = "sui_sha";
this.name = "碎砂掌";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "掌落下去，砂要碎。碎砂不难，难在掌不疼。";
this.upgrade = "kong_shou";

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
    return { gj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

