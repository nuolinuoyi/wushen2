this.inherits(NPC);
this.set({
    name: "守夜人",
    desc: "长街上唯一的巡夜人。披着一件很旧的外袍，手里提着一盏砂灯。灯光是白的，照不远。",
    title: "砂城巡夜",
    gender: 2,
    age: 29,
    per: 26,
    score: 10,
    family: FAMILIES.NONE,
    level: 1,
    max_mp: 600,
    max_hp: 2000,
    prop: { gj: 300, fy: 100, mz: 200 }
});
this.on_master = function (me) {
    return me.notify_fail("守夜人把灯往下一压：夜里不教人。");
}
