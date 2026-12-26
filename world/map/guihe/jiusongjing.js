this.inherits(ROOM);
this.set({
    name: "旧松径",
    desc: "坡上是两排夹道的卧松，树干都朝路心弯过去，弯得极低，人在底下走过，要微微低头才能过去。松枝上挂着许多细长的白羽，有的还新，有的已经被风吹得只剩羽轴，一根一根垂着，走一步，头顶便被羽梢扫一下。路是拿青石铺的，石缝里填着松脂，日头晒过，树脂渗出一点淡黄。径中有一块被人坐得发亮的大青石，石面上搁着一只旧竹篓，篓里垫着干松针，针上躺着十几根白羽；篓边还搁着一截磨秃的竹管，管口对着来路，像有人在等谁回来。",
    exits: { north: "guihe/zhenyutai", south: "guihe/heqipo" }
});
this.set_npc("npc/guihe/xunheren", "npc/guihe/shiyuke", "npc/guihe/laosongweng");
