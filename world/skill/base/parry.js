this.inherits(SKILL);
this.id = "parry";
this.name = "招架枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。挡不是硬碰，是把对方的路引到空处。";
this.parry_actions = [
    "$N抬手，把$n的来势引到一边",
    "$N用小臂架住，退半步卸掉力",
    "$N侧身，让$n的$l打在自己的护臂上"
];
this.set_default(this.id);
this.query_prop = function (lv) { return { zj: lv }; }
