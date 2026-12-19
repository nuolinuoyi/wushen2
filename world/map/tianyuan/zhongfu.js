this.inherits(ROOM);
this.set({
    name: "中腹",
    desc: "棋枰的中腹，星线最开阔的地方。四下空空落落，没有边没有角，只有风在纵横十九道上不紧不慢地来回走，像一只看不见的手，一行一行数着格子。往哪边看都看不到尽头，往哪边走都像在原地；只有偶尔一声极远的「啪」响，从头顶极深处传来，提醒你这一盘棋还在下。风里飘着一点极淡的松烟味，像是有人在这里焚过香、等了很久很久。",
    exits: { north: "tianyuan/tianyuan", south: "tianyuan/jiaojiang" }
});
this.set_npc("npc/tianyuan/guanjusou", "npc/tianyuan/jiecaigui", "npc/tianyuan/bianjiaoyan");
