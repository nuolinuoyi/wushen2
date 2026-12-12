this.inherits(NPC);
this.set({
    name: "铁匠",
    desc: "长街拐角一个敞着门的棚，炉子里的火不大，铁砧上横着一把没开刃的剑。铁匠光着上身，肩上一道旧疤。",
    title: "砂城铁匠",
    gender: 0,
    age: 38,
    per: 22,
    score: 6,
    family: FAMILIES.NONE,
    level: 1,
    max_mp: 200,
    max_hp: 1000,
    prop: { fy: 40 }
});
this.set_goods(
    "eq/t0/jian", "eq/t0/dao", "eq/t0/qiang", "eq/t0/gun", "eq/t0/bian", "eq/t0/anqi",
    "eq/t0/cloth", "eq/t0/shoes", "eq/t0/wrist",
    "eq/t1/jian", "eq/t1/dao", "eq/t1/qiang", "eq/t1/gun", "eq/t1/bian", "eq/t1/anqi",
    "eq/t1/cloth", "eq/t1/shoes", "eq/t1/wrist"
);
this.on_master = function (me) {
    return me.notify_fail("铁匠把锤子往铁砧上一磕：我只打铁，不打人。");
}

this.set_ask("铁", function (me) {
    return me.notify("「砂里的铁脆，要掺旧的打。头两档是给新手的，往上就得自己下墟找。」");
});
this.set_ask("装备", function (me) {
    return me.notify("「剑刀枪棍鞭、还有那几把短镖，头两档我都打。一档一档往上换，装备跟不上，武录再高也白搭。」");
});
this.set_ask("墟", function (me) {
    return me.notify("「墟里掉的东西比我打得好。我这铺子，只是让你别空着手去。」");
});
