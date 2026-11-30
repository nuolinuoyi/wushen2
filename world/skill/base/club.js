this.inherits(SKILL);
this.id = "club";
this.name = "棍枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。棍没有锋，全靠一层一层压下去。";
this.attack_actions = [
    "$N把$W横过来，压在$n的$l上",
    "$N抡$W扫过下盘，砂被带起来一片",
    "$N用$W的末梢点了点$n的$l"
];
this.set_default(this.id);
this.query_prop = function (lv) { return { gj: parseInt(lv / 3), zj: parseInt(lv / 4) }; }
