this.inherits(ROOM);
this.set({
    name: "角劫",
    desc: "棋枰的角落，星子挤得格外密，密密匝匝悬在头顶，明灭不定，此起彼落，像一群围着灯火打转的飞蛾。这里的星光比别处都亮，也比别处都短命：每隔几息，便有一颗星子被什么无形的东西连根提走，空出来的那一点，立刻又被旁边涌来的光填去一半。你站在这里，会莫名其妙地觉得心浮，仿佛自己也在被谁数着气，只等数到最后一口气。",
    exits: { north: "tianyuan/zhongfu", south: "tianyuan/xingping" }
});
this.set_npc("npc/tianyuan/bianjiaoyan", "npc/tianyuan/bianjiaoyan", "npc/tianyuan/jiecaigui");
