this.inherits(ROOM);
this.set({
    name: "药畦",
    desc: "一畦一畦的旧药田，田垄还整齐地排着，垄沟里却早已长满了膝高的杂草。几株药苗长得比人还高，根茎粗壮，叶子油亮，风一过便齐齐伏下去又齐齐立起来，像是在打量来人。田垄尽头横着一条石渠，渠里没有水，只有一层厚厚的干药渣，踩上去「咔嚓」作响。",
    exits: { north: "xuanpu/tenglang", south: "xuanpu/yuanmen" }
});
this.set_npc("npc/xuanpu/tengjing", "npc/xuanpu/tengjing", "npc/xuanpu/caomei");
