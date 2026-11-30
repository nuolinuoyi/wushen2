this.inherits(SKILL);
this.id = "tai_shou";
this.name = "抬手";
this.grade = 0;
this.type = SKILL_TYPES.SKILL;
this.desc = "抬手不是挡，是把来路抬高一点。高一点，就过去了。";
this.upgrade = "ban_shi";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手一引，把$n的劲卸到一边",
    "$N架子不动，$n这一下撞在$W上，滑开了"
];
this.can_enables = ["parry"];
this.learn_condition = {
    max_mp: 0,
    skill: {
        parry: 0
    }
};
this.query_prop = function (lv) {
    return { zj: CURVE(lv) * 0.275 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: CURVE(lv) * 0.550,
            fy: CURVE(lv) * 0.303
        }
    };
};
// 这一录没有独立绝招，靠熟。

