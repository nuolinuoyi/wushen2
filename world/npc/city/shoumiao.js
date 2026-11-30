this.inherits(NPC);
this.set({
    name: "守庙人",
    desc: "一个很瘦的老人，穿着洗得发白的短褂。他坐在香案边上，手里一直在搓一根砂绳。",
    title: "砂城旧庙看守",
    gender: 1,
    age: 63,
    per: 20,
    score: 5,
    family: FAMILIES.NONE,
    level: 0,
    max_mp: 200,
    max_hp: 800,
    prop: { fy: 60 }
});
this.on_master = function (me) {
    return me.notify_fail("守庙人摇了摇头：我不收徒弟。你要学东西，去墙上自己挑。");
}
