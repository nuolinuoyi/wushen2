this.inherits(NPC);
this.set({
    name: "老石",
    desc: "广场上摆摊的老头，摊子只有一块布和几块石头。他不吆喝，谁停下来他就抬一下眼。",
    title: "砂城摊主",
    gender: 1,
    age: 55,
    per: 18,
    score: 5,
    family: FAMILIES.NONE,
    level: 0,
    max_mp: 200,
    max_hp: 600
});
this.on_master = function (me) {
    return me.notify_fail("老石摆摆手：我只卖石头，不教拳。");
}
