this.inherits(ROOM);
this.set({
    name: "虚潮眼",
    desc: "碎槎廊的尽头，虚潮在这里打了个旋，旋成一个半人高的眼。眼里的东西不是水，倒像是隔着一层毛玻璃看另一处天地：有山，有城，有人挑着灯走在长街上，人影一晃就散了，散了又重新聚起来。潮眼的边缘不停剥落着细碎的灰白光点，落在人身上不凉不烫，只叫人心里忽然一空，像是忘了自己原本要去哪里。再往前，虚潮让出了一条窄路。",
    exits: { north: "xuhai/wuanzhou", south: "xuhai/suicha" }
});
this.set_npc("npc/xuhai/shoucha", "npc/xuhai/shizhou", "npc/xuhai/chaoxiake");
