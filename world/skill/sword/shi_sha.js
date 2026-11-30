this.inherits(SKILL);
this.id = "shi_sha";
this.name = "拾砂式";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "三式都是从砂里拾东西来的：弯腰，伸手，拿住。练熟了，剑也这么走。";
this.upgrade = "duan_liu";

this.attack_actions = [
    "$N把$W横在身前，脚下不丁不八，照着$n的$l递过去",
    "$N侧身，$W顺着砂面滑出去，落在$n的$l"
];
this.can_enables = ["sword"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        sword: 1
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        sword: {
            gj: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

