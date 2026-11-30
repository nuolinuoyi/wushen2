this.inherits(NPC);
this.set({
    name: "客舍主人",
    desc: "一个女人，围着一条洗旧了的围裙。她说话很慢，像在数手上的砂。",
    title: "砂城客舍主人",
    gender: 2,
    age: 37,
    per: 30,
    score: 5,
    family: FAMILIES.NONE,
    level: 0,
    max_mp: 300,
    max_hp: 1200,
    prop: { fy: 50 }
});
this.on_master = function (me) {
    return me.notify_fail("她笑了笑：我只管床，不管武。");
}
