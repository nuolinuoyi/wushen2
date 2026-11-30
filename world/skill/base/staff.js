this.inherits(SKILL);
this.id = "staff";
this.name = "枪枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。长兵器的好处是，你还没走近，它已经到了。";
this.attack_actions = [
    "$N把$W平平地送出去，枪尖在$n的$l上点了一下",
    "$N抖腕，$W的尖子画出一个小圈，罩住$n的$l",
    "$N撤步，$W从下往上挑$n的$l"
];
this.set_default(this.id);
this.set_pfm("ci", {
    name: "直取",
    distime: 5000,
    mp: 5,
    weapon_type: WEAPON_TYPE.STAFF,
    use: function (me, target, lv) {
        me.send_room("<hic>$N把$W压平，一口气送到底</hic>", target);
        me.do_attack({ target: target, gj: me.gj * 1.15, mz: me.mz, no_dodge: false });
        me.end_attack(target);
    },
    query_desc: function () { return "一枪直进，伤害提高一成半。"; }
});
this.query_prop = function (lv) { return { gj: parseInt(lv / 3), mz: parseInt(lv / 10) }; }
