this.inherits(SKILL);
this.id = "yao_gu";
this.name = "咬骨";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "咬住就不放。骨头比肉硬，也比肉记得久。";
this.upgrade = "tun_guang";

this.attack_actions = [
    "$N低头一咬，牙齿扣住$n的$l",
    "$N扑上去，一口咬在$n的$l"
];
this.can_enables = ["bite"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        bite: 10
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        bite: {
            gj: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

