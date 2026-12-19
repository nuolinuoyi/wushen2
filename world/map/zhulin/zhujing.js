this.inherits(ROOM);
this.set({
    name: "竹径",
    desc: "一条被落叶掩住大半的土径，两侧的竹子高得遮了天，只漏下几缕青白色的光。雾从脚踝处漫上来，凉丝丝地贴着皮肤，每走一步，脚下的落叶都要发出黏腻的响声，像是踩在什么活物的身上。竹竿上凝着一层极细的水珠，风一吹，水珠顺竿而下，滴进雾里就没声了。",
    exits: { north: "zhulin/wulin" }
});
this.set_npc("npc/zhulin/zhuyeyao", "npc/zhulin/zhuyeyao", "npc/zhulin/wutengguai");
