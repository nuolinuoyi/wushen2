this.inherits(ROOM);
this.set({
    name: "荒祠前庭",
    desc: "荒草长满了前庭，只有一条被踩出来的小径从门口通向正殿。小径两旁的草丛里，零散地立着几尊石像，石像的脸都被人凿去了。香炉倒在阶下，炉里的香灰早结成了硬块。可你分明闻到一股淡淡的线香味，新鲜得像刚点上不久。正殿的窗纸后面，一点绿光一闪，又灭了。",
    exits: { north: "huci/candian" }
});
this.set_npc("npc/huci/huhuo", "npc/huci/zhiren");
