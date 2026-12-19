this.inherits(ROOM);
this.set({
    name: "问天台",
    desc: "云雾之上只有一块极平极大的青石平台，台面光可鉴人，映着头顶低得仿佛伸手可触的天。台上什么都没有——没有殿宇，没有香炉，没有碑刻，只在最高处那级石阶上，孤零零坐着一个人。他身边放着一块青石，石面被磨得温润；再往远处看，云海一直铺到天边，仿佛只需再迈一步，就能踩进那片灰白里去。",
    exits: { south: "wentianlu/yunkai" }
});
this.set_npc("npc/wentianlu/qianchen");
