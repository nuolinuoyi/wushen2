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

this.set_ask("夜", function (me) {
    return me.notify("守夜人把砂灯往上提了提：「夜里砂会动。不是风，是底下有东西在走。」");
});
this.set_ask("墟", function (me) {
    return me.notify("「墟口的碑写着此处向下。往下的人多了，上来的少。」");
});
this.set_ask("砂金", function (me) {
    return me.notify("「砂金薄，一叠才够买一包药。攒钱别攒砂金，攒了就卖。」");
});
this.set_ask("六门", function (me) {
    return me.notify("「六扇门夜里都关着，只有无声那扇从来不开。他们有条缝收信。」");
});
