this.inherits(SKILL);
this.id = "cai_sha";
this.name = "踩砂";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "砂上走路不陷，靠的是脚底那点轻。";
this.upgrade = "sui_feng";

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        dodge: 1
    }
};
this.query_prop = function (lv) {
    return { ds: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

