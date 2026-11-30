this.inherits(SKILL);
this.id = "juan_chen";
this.name = "卷尘";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "一卷，尘土跟着走。眼睛一迷，鞭就到了。";
this.upgrade = "fu_xing";

this.attack_actions = [
    "$N手腕一抖，$W抽在半空，末梢落在$n的$l",
    "$N绕了一圈，$W从背后卷向$n的$l"
];
this.can_enables = ["whip"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        whip: 10
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        whip: {
            gj: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

