this.inherits(ROOM);
this.set({
    name: "葬剑窟",
    desc: "石台之后是一道向下的裂谷，谷底埋着剑冢最老的那批剑。谷岩壁上嵌满剑柄，一层叠一层，像一本倒着插满书页的巨册。谷底中央的空地上盘着一团半透明的白影，影子里有千万柄细小的剑在不停地聚散，每一次聚拢，都隐约显出一个人的轮廓——高的，矮的，老的，少的，全都在那一团影子里，不甘心地活了一遍又一遍。",
    exits: { south: "jianzhong/jianxintai" }
});
this.set_npc("npc/jianzhong/wanling");
