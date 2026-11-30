this.inherits(SKILL);
this.id = "unarmed";
this.name = "拳枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。没有兵器的人，只剩下手。手够硬，就够了。";
this.attack_actions = [
    "$N握拳，照着$n的$l砸下去",
    "$N侧肘撞向$n的$l，骨头先响了一声",
    "$N贴身，用手背抽在$n的$l上"
];
this.set_default(this.id);
this.set_pfm("zhong", {
    name: "重击",
    distime: 5000,
    mp: 5,
    use: function (me, target, lv) {
        me.send_room("<hiy>$N把全身的力压进一拳，砸在$n身上</hiy>", target);
        me.do_attack({ target: target, gj: me.gj * 1.3, mz: me.mz });
        me.end_attack(target);
    },
    query_desc: function () { return "蓄力一击，伤害提高三成。"; }
});
this.query_prop = function (lv) { return { str: parseInt(lv / 10) }; }
