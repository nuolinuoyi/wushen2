this.inherits(SKILL);
this.id = "ban_shi";
this.name = "半式";
this.grade = 1;
this.type = SKILL_TYPES.SKILL;
this.desc = "只学半式。半式够挡，全式太慢。";
this.upgrade = "rang_shou";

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

