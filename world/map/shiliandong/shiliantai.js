this.inherits(ROOM);
this.set({
    name: "试炼台",
    desc: "熔岩河的对岸是一座天然的石台，台面平阔，正中嵌着一块刻满古老符文的铁牌。铁牌四周的石缝里沁出的不是苔，而是一缕缕暗红的热气。台角堆着一大堆奇形怪状的碎石，你走近时，那堆石头缓缓地站了起来——原来不是碎石，是一尊半人高的石魁，肩头还残留着当年开山祖师留下的那一炉炉灰。",
    exits: { south: "shiliandong/rongyanku" }
});
this.set_npc("npc/shiliandong/zhendong");
