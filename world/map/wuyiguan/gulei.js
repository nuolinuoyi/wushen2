this.inherits(ROOM);
this.set({
    name: "骨垒",
    desc: "关楼之后是一片开阔的沙砾地，地里堆着十来座矮矮的垒，垒不高，才到人腰，却不是用石头垒的——底下压着锈坏的兵器，上头盖着沙，沙里露着一截一截发白的骨节与残甲。风从垒间穿过，呜呜地响，像很多人同时压着嗓子说话。垒与垒之间踩出了一条路，路面被脚底磨得发硬，硬路上每隔几步便丢着一只破旧的水囊，囊口朝上，里面积着半囊沙。远处有一根旗杆孤零零立着，杆上什么也没挂，只系着一条褪色的布条，飘一下，停一下，像有人还在那边守着。",
    exits: { north: "wuyiguan/tongpaoying", south: "wuyiguan/guanlou" }
});
this.set_npc("npc/wuyiguan/fengshakui", "npc/wuyiguan/liejiaqi", "npc/wuyiguan/fengjiafu");