this.inherits(SKILL);
this.id = "zhi_sha";
this.name = "掷砂";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "一把砂撒出去，先迷眼，再递东西。";
this.upgrade = "san_dian_yu";

this.attack_actions = [
    "$N抬手，几点东西扑向$n的$l",
    "$N袖口一翻，暗光直奔$n的$l"
];
this.can_enables = ["throwing"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        throwing: 1
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        throwing: {
            gj: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

