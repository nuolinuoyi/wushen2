this.inherits(SKILL);
this.id = "bite";
this.name = "噬咬枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。垠兽的东西。人练这个，先得学会不把自己当人。";
this.attack_actions = [
    "$N扑上去，牙咬在$n的$l上",
    "$N喉咙里发出低响，撕向$n的$l",
    "$N不闪不避，用牙换了一记"
];
this.set_default(this.id);
this.query_prop = function (lv) { return { gj: parseInt(lv / 5), mz: parseInt(lv / 5) }; }
