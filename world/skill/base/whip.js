this.inherits(SKILL);
this.id = "whip";
this.name = "鞭枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。鞭子不听话，练到最后是它在带你。";
this.attack_actions = [
    "$N腕子一抖，$W在空中拐了个弯，抽向$n的$l",
    "$N把$W收回来又甩出去，像在写一个字",
    "$N绕到侧边，$W贴着地面扫$n的$l"
];
this.set_default(this.id);
this.query_prop = function (lv) { return { gj: parseInt(lv / 3), ds: parseInt(lv / 6) }; }
