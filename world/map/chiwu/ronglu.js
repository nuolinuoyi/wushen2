this.inherits(ROOM);
this.set({
    name: "熔炉坊",
    desc: "一排七座熔炉顺着山壁排开，炉膛里的火是暗红色的，把整间坊映得像黄昏。炉前的铁砧上搁着烧红的剑坯，火星溅到地上，眨眼就凉成了黑点。铁娘子围着一条打满补丁的厚皮围裙，正拎着一把比常人的铁锤还大一倍的大锤，一下一下地敲。",
    exits: { west: "chiwu/yanwuping" }
});
this.no_fight = true;
this.set_npc("npc/chiwu/tieniangzi");
