this.inherits(SKILL);
this.id = "luo_ao_zhan";
this.name = "落坳斩";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "一刀从肩劈到胯。旧庙的墙上有一道这样的痕，很深。";
this.upgrade = "yi_dao_hen";

this.attack_actions = [
    "$N一刀从肩上落下来，砍向$n的$l",
    "$N压腕，$W贴着砂面削过去，抹向$n的$l"
];
this.can_enables = ["blade"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        blade: 10
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.7 };
};
this.query_enable_prop = function (lv) {
    return {
        blade: {
            gj: lv * 1.4,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

