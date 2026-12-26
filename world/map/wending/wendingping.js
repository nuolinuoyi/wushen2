this.inherits(ROOM);
this.set({
    name: "问鼎坪",
    desc: "九鼎阶的尽头豁然开出一片极大的石坪，石坪用整块山岩削平，坪面中央陷下去一个巨大的圆形凹槽，槽内平平铺着一层细铜屑，铜屑被风推成一圈一圈的细纹，像一潭静止的铜色水。坪的四角各立着一根石柱，柱上原本系着铁链，链子如今断了，断口处却还紧紧缠在柱上，链环个个都有手腕粗，垂在地上，被苔藓吃掉了一半。石坪边缘有一道矮栏，栏杆外云海翻涌，云隙里偶尔能看见更远处还有更高的山，山影隐隐，像有无数座这样的台，一座连着一座，一直连到天边。坪上风大，风里夹着细碎的铜鸣，一声一声，像很多口鼎在很远的地方同时响着。",
    exits: { north: "wending/wendingxin", south: "wending/jiudingjie" }
});
this.set_npc("npc/wending/wendingke", "npc/wending/shoudingren", "npc/wending/judinglishi");