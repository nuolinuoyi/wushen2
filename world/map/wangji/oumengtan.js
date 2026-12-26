this.inherits(ROOM);
this.set({
    name: "鸥盟滩",
    desc: "沙嘴往北是一片缓缓涨落的浅滩，滩面上缀满被水冲上岸的碎贝壳，白花花一层，踩上去「咔嚓」作响。浅滩中央聚着大群白鸥，一片白羽铺了半滩，你走近，最外围的几只只是往旁边挪了两步，里面的却仍然低着头理羽，仿佛天塌下来也不及翅上一根乱羽要紧。滩心立着一块半埋的旧石碑，碑上刻着「鸥盟」二字，碑脚被水冲出一圈凹槽，槽里积水，水面上漂着一片白芦花，打着旋儿，总也不肯流走。碑后，一条窄窄的竹栈栈道通向北面的水心。",
    exits: { north: "wangji/wangjiting", south: "wangji/shatou" }
});
this.set_npc("npc/wangji/baioukui", "npc/wangji/wangjike", "npc/wangji/mengounv");