this.inherits(SKILL);
this.id = "duan_liu";
this.name = "断流十三剑";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "十三剑连着一口气使完，中间不留缝。断的不是人，是人的念头。";
this.upgrade = "bai_xian";

this.attack_actions = [
    "$N把$W横在身前，脚下不丁不八，照着$n的$l递过去",
    "$N侧身，$W顺着砂面滑出去，落在$n的$l"
];
this.can_enables = ["sword"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        sword: 10
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        sword: {
            gj: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

