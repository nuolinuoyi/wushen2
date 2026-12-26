this.inherits(ROOM);
this.set({
    name: "无字碑",
    desc: "栈道尽头是一块凸出壁面的石坪，坪上立着一通碑。碑是整块青石凿的，碑体极厚，却通体素净，正面没有刻一个字；翻到碑背，才看见密密麻麻凿满了深深浅浅的凿痕——不是字，是一道一道的横数，数得极密，从碑脚一直数到碑顶，再也数不上去。碑脚的石座被磨得光亮，光亮的石面上搁着几把铁锤与小凿，锤柄早已朽断，铁头却还泛着冷光，像是随手放下，下回还要拿起来接着凿。石坪边缘长着几丛矮松，松枝斜斜伸向云海，枝上挂着旧布条，布条上墨迹褪尽，只闻风过时，松针间一阵细细的沙沙声，像有人在碑前低声数着数。",
    exits: { north: "wanren/wanrenxin", south: "wanren/qianchizhan" }
});
this.set_npc("npc/wanren/zaobike", "npc/wanren/shoubeiwen", "npc/wanren/xuanzhanyuan");