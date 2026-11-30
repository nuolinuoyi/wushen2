this.inherits(SKILL);
this.id = "nie_sha";
this.name = "啮砂";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "牙咬住砂，练的是不松口。";
this.upgrade = "yao_gu";

this.attack_actions = [
    "$N低头一咬，牙齿扣住$n的$l",
    "$N扑上去，一口咬在$n的$l"
];
this.can_enables = ["bite"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        bite: 1
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        bite: {
            gj: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

