this.inherits(SKILL);
this.id = "di_men";
this.name = "抵门";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "门往里推的时候，人往里顶。顶住了，门就不开。";
this.upgrade = "xie_li";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手一引，把$n的劲卸到一边",
    "$N架子不动，$n这一下撞在$W上，滑开了"
];
this.can_enables = ["parry"];
this.learn_condition = {
    max_mp: 30,
    skill: {
        parry: 1
    }
};
this.query_prop = function (lv) {
    return { zj: CURVE(lv) * 0.425 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: CURVE(lv) * 0.850,
            fy: CURVE(lv) * 0.468
        }
    };
};
// 这一录没有独立绝招，靠熟。

