this.inherits(SKILL);
this.id = "sui_feng";
this.name = "随风";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "风往哪走，人往哪走。风停，人也停。";
this.upgrade = "ying_bu_liu";

this.attack_actions = [
    "$N脚下一错，人已经不在原处，$n打了个空",
    "$N顺着风让开半步，$n的力落了空"
];
this.can_enables = ["dodge"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        dodge: 10
    }
};
this.query_prop = function (lv) {
    return { ds: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        dodge: {
            ds: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

