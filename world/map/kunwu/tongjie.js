this.inherits(ROOM);
this.set({
    name: "铜阶山门",
    desc: "九九八十一级铜阶，从山脚一直铺进山腰的云雾里。每一级台阶都是一整块浇铸的青铜，阶面被无数双脚磨得发亮，边缘却还留着浇铸时溅出的铜瘤。阶旁立着两尊无面的铜人，各执一柄未开刃的铜剑，剑尖斜指向天。风从山上下来，带着一股干燥的、微微发甜的铁锈味；阶面上积着薄薄一层铜屑，脚步声踩上去，细碎得像有人在你耳后低声磨刀。",
    exits: { north: "kunwu/feilu" }
});
this.set_npc("npc/kunwu/tongzha", "npc/kunwu/tongzha", "npc/kunwu/tongzha");
