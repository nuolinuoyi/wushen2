this.inherits(SKILL);
this.id = "blade";
this.name = "刀枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。刀不讲究留手，一刀下去，砂面上会留一道沟。";
this.attack_actions = [
    "$N抬$W，从$n的$l一路压下去",
    "$N侧身让开半步，$W反手抹向$n的$l",
    "$N把$W抡圆了，风声先到，刀后到"
];
this.set_default(this.id);
this.set_pfm("zhan", {
    name: "斩",
    distime: 5000,
    mp: 5,
    weapon_type: WEAPON_TYPE.BLADE,
    use: function (me, target, lv) {
        me.send_room("<hir>$N双手举$W过顶，落下时砂面被劈开一道白线</hir>", target);
        me.do_attack({ target: target, gj: me.gj * 1.2, mz: me.mz });
        me.end_attack(target);
    },
    query_desc: function () { return "一击，伤害提高两成，命中不变。"; }
});
this.query_prop = function (lv) { return { gj: parseInt(lv / 2) }; }
