this.inherits(ROOM);
this.set({
    name: "荒圃门",
    desc: "园门只剩两根半截门柱，门洞里跨着一道齐腰高的铁门槛，早被藤蔓缠成了绿柱子。门楣上一块「西苑」石额歪挂着，额角的「苑」字缺了一撇，那是被一条碗口粗的藤顶掉的。往里望，整座园子绿得发黑，草叶上浮着一层湿冷的白汽，白汽里隐约有几道人影在弯腰刨土，刨两下，又直起来朝你这边看。",
    exits: { north: "xiyuan/yaopeng" }
});
this.set_npc("npc/xiyuan/yaoren", "npc/xiyuan/yaoren", "npc/xiyuan/yaoren");
