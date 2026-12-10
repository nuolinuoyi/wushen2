this.inherits(SKILL);
this.id = "xie_li";
this.name = "卸力";
this.grade = 2;
this.type = SKILL_TYPES.SKILL;
this.desc = "力过来不硬接，往斜里引。引开了，力就散了。";
this.upgrade = "guan_men_ban";

// 与十二阶尺度 S(i)=1.75^i 同底：每 500 录阶升一档
const CURVE = function (lv) { return Math.pow(1.75, lv / 500); };

this.attack_actions = [
    "$N抬手一引，把$n的劲卸到一边",
    "$N架子不动，$n这一下撞在$W上，滑开了"
];
this.can_enables = ["parry"];
this.learn_condition = {
    max_mp: 120,
    skill: {
        parry: 10
    }
};
this.query_prop = function (lv) {
    return { zj: CURVE(lv) * 0.575 };
};
this.query_enable_prop = function (lv) {
    return {
        parry: {
            zj: CURVE(lv) * 1.150,
            fy: CURVE(lv) * 0.632
        }
    };
};
// 这一录没有独立绝招，靠熟。

