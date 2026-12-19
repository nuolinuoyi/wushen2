this.inherits(ROOM);
this.set({
    name: "寨门",
    desc: "两根扎进礁石里的巨木绑成一座粗糙的寨门，门上钉着一块被海风吹得发白的鱼骨牌，牌上用焦炭写着「黑帆」二字，字迹被雨水泡得歪歪扭扭。寨门两侧各有一座木望楼，楼上的弩手正眯着眼往这边瞅。门后一条栈桥伸向礁岛深处，桥板被潮水泡得发黑，桥缝里塞满了碎贝壳。",
    exits: { north: "heifan/zhanqiao" }
});
this.set_npc("npc/heifan/shuifei", "npc/heifan/shuifei", "npc/heifan/nushou");
