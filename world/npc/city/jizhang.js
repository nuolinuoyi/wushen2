this.inherits(NPC);
this.set({
    name: "记账人",
    desc: "破局里唯一坐着的人。面前一张矮桌，桌上有一本很厚的册子，册子上的字密得像砂。",
    title: "砂城记录者",
    gender: 2,
    age: 34,
    per: 24,
    score: 10,
    family: FAMILIES.NONE,
    level: 1,
    max_mp: 500,
    max_hp: 1500,
    prop: { fy: 80 }
});
this.on_master = function (me) {
    return me.notify_fail("记账人头也不抬：我记的是死人，不记徒弟。");
}
