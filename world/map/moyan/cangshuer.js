this.inherits(ROOM);
this.set({
    name: "藏书阁二层",
    desc: "二层的楼板塌了一半，露出的横梁上密密麻麻写满了蝇头小楷，字迹有的工整有的潦草，越往深处越乱，最后几乎成了狂草。书架间的过道上散落着几只笔架，毛笔还斜插着，笔尖蘸满了墨，墨珠一滴一滴地往下坠，落在楼板上却没有洇开，反而聚成了一小团微微蠕动的黑。",
    exits: { north: "moyan/mohai", south: "moyan/cangshuyi" }
});
this.set_npc("npc/moyan/kuilei", "npc/moyan/shudu");
