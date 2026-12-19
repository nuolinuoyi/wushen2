this.inherits(ROOM);
this.set({
    name: "藤廊",
    desc: "一条原本用来晾药的长廊，如今被一株老藤从这头缠到那头，粗藤搭在廊柱上，细藤垂在头顶，织成了一条密不透光的绿廊。人在廊中走，前后左右尽是垂落的藤条，偶尔一根藤条无风自动，极轻地贴一下你的后颈，凉得人一激灵。廊顶的藤叶缝隙里漏下几线天光，照得满地碎影不停地晃。",
    exits: { north: "xuanpu/puxin", south: "xuanpu/yaoji" }
});
this.set_npc("npc/xuanpu/caomei", "npc/xuanpu/caomei", "npc/xuanpu/yaotong");
