this.inherits(ROOM);
this.set({
    name: "更鼓楼",
    desc: "一座倾斜的木楼，楼梯被无数双脚踩得凹下去，凹处积着经年不散的夜色。楼顶悬着一面比门板还大的更鼓，鼓皮呈灰白色，上面不知被敲过多少回，敲得鼓起了一层细毛；鼓边垂着两根鼓槌，槌头裹着旧布，布已磨成了透明。风从楼窗灌进来，鼓皮便轻轻颤一下，发出极低的嗡鸣——像是在代人记着时辰，也像是在替谁数着还没过去的长夜。",
    exits: { north: "changye/wuxiaojie" }
});
this.set_npc("npc/changye/shougengren", "npc/changye/shougengren", "npc/changye/shougengren");
