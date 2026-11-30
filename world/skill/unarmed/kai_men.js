this.inherits(SKILL);
this.id = "kai_men";
this.name = "开门拳";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "第一拳不为打人，为把门推开。门开了，后面才好走。";
this.upgrade = "sui_sha";

this.attack_actions = [
    "$N上前半步，一掌推向$n的$l",
    "$N沉肘，拳从下往上打在$n的$l"
];
this.can_enables = ["unarmed"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        unarmed: 1
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        unarmed: {
            gj: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

