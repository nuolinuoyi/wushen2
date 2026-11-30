this.inherits(SKILL);
this.id = "men_shuan";
this.name = "门闩式";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "客栈的门闩，横过来就是一棍。挡得住人才叫闩。";
this.upgrade = "chen_zhong";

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
    return { gj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        club: {
            gj: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

