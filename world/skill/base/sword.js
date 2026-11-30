this.inherits(SKILL);
this.id = "sword";
this.name = "剑枢";
this.grade = 0;
this.type = SKILL_TYPES.BASE;
this.desc = "十一武枢之一。剑走的是线，不是力。练到深处，出手只剩一道白。";
this.attack_actions = [
    "$N用$W照着$n的$l划过去，线很直",
    "$N手腕一沉，$W在$n的$l上停了一瞬，才往下走",
    "$N退半步，$W斜斜地递出去，像在量$n的$l"
];
this.set_default(this.id);
this.set_pfm("lian", {
    name: "连刺",
    distime: 5000,
    mp: 5,
    weapon_type: WEAPON_TYPE.SWORD,
    use: function (me, target, lv) {
        me.send_room("<hig>$N把$W压低，连着送出去两下</hig>", target);
        me.do_attack({ target: target, gj: me.gj, mz: me.mz });
        me.do_attack({ target: target, gj: me.gj, mz: me.mz });
        me.end_attack(target);
    },
    query_desc: function () { return "对同一目标连刺两次，各自结算。"; }
});
this.query_prop = function (lv) { return { mz: lv }; }
