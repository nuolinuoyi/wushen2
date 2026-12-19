this.inherits(ROOM);
this.set({
    name: "沉钟庭",
    desc: "湖底一片开阔的石庭，庭柱早已倒了大半，只剩几根还立着，柱身上缠满水草。庭心有一方凹下去的地穴，穴口黑黢黢的，看不出深浅；穴沿的石栏上刻着一圈浅浅的波浪纹，纹路里嵌着碎铜屑，在蓝光下泛着冷冷的光。你走近时，地穴深处恰在这里传来一声极闷的轻响，像是有什么东西翻了个身。",
    exits: { north: "bishui/zhongxin", south: "bishui/dijie" }
});
this.set_npc("npc/bishui/shuimu", "npc/bishui/shuimu", "npc/bishui/nishui");
