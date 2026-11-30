this.inherits(SKILL);
this.id = "sha_kou_dao";
this.name = "砂口刀法";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "墟口那些守门人用的刀。不讲究，只讲究快。";
this.upgrade = "luo_ao_zhan";

this.attack_actions = [
    "$N一刀从肩上落下来，砍向$n的$l",
    "$N压腕，$W贴着砂面削过去，抹向$n的$l"
];
this.can_enables = ["blade"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        blade: 1
    }
};
this.query_prop = function (lv) {
    return { gj: lv * 0.4 };
};
this.query_enable_prop = function (lv) {
    return {
        blade: {
            gj: lv * 0.8,
            mz: lv * 0.3
        }
    };
};

// 这一录没有独立绝招，靠熟。

