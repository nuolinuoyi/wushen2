this.inherits(ROOM);
this.set({
    name: "悬空廊",
    desc: "桥的尽头是一段悬在空中的长廊，廊柱一根根立着，却没有底也没有顶，四壁空空，风从每一根柱子的缝隙里穿过去。廊中飘着些淡得几乎看不见的人影，像是旧年从这里走过的人留下的残念；你每走一步，那些影子便散开，等你走过去了，又在身后慢慢聚拢。",
    exits: { north: "duxu/jingtai", south: "duxu/yinqiao" }
});
this.set_npc("npc/duxu/xuling", "npc/duxu/xuling", "npc/duxu/kongshou");
