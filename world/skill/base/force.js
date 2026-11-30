this.inherits(SKILL);
this.id = "force";
this.name = "内息枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.force_rad = 0.1;
this.desc = "十一武枢之一。气在皮肤下面走，走顺了，伤就来得慢一些。";
this.attack_actions = ["$N调息，掌风带着一点热，压向$n的$l"];
this.set_default(this.id);
this.query_prop = function (lv) {
    return {
        con: parseInt(lv / 10),
        limit_mp: 100 + lv * 5,
        desc: "唯一：将你内力的10%转化为气血"
    };
};
