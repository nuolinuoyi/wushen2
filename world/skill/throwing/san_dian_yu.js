this.inherits(SKILL);
this.id = "san_dian_yu";
this.name = "三点雨";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "三枚一起走，落点像下雨。躲得过一滴，躲不过三滴。";
this.upgrade = "wu_sheng";

this.attack_actions = [
    "$N抬手，几点东西扑向$n的$l",
    "$N袖口一翻，暗光直奔$n的$l"
];
this.can_enables = ["throwing"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        throwing: 10
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        throwing: {
            gj: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

