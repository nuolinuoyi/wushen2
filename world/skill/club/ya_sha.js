this.inherits(SKILL);
this.id = "ya_sha";
this.name = "压砂棍";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "棍子压下去，把砂压实。人也压实。";
this.upgrade = "men_shuan";

this.attack_actions = [
    "$N横过$W，压着风砸向$n的$l",
    "$N抡起$W，一路砸到底，落在$n的$l"
];
this.can_enables = ["club"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        club: 1
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        club: {
            gj: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

