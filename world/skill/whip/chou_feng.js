this.inherits(SKILL);
this.id = "chou_feng";
this.name = "抽风";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "鞭子抽的不是人，是风。风断了，人就慢了。";
this.upgrade = "juan_chen";

this.attack_actions = [
    "$N手腕一抖，$W抽在半空，末梢落在$n的$l",
    "$N绕了一圈，$W从背后卷向$n的$l"
];
this.can_enables = ["whip"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        whip: 1
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        whip: {
            gj: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

