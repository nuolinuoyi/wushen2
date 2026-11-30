this.inherits(SKILL);
this.id = "dodge";
this.name = "身法枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。不是跑得快，是让别人打空。砂地上没有脚印，就是练成了。";
this.dodge_actions = [
    "$N脚下一软，整个人往侧边滑开",
    "$N几乎不动，只把肩让开半寸",
    "$N后仰，$n的手从面前擦过去"
];
this.set_default(this.id);
this.query_prop = function (lv) { return { dex: parseInt(lv / 10) }; }
