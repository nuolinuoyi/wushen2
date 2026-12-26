this.inherits(ROOM);
this.set({
    name: "悬镜廊",
    desc: "碑林尽头是一道长廊，廊没有墙，也没有屋顶，两侧只悬着一排排的镜子，镜子大小不一，都用一根细银链从看不见的高处垂下来，离地三尺，悬在半空。镜子有的圆，有的方，有的缺了一角，镜面都朝着廊心，走过时整个人便在镜中转了一圈又一圈，一圈比一圈淡。廊中的地上铺着白玉砖，砖缝里嵌着细细的银丝，丝线一直延伸到廊的尽头，尽头那面最大的镜子前，丝线绕出一个圈，圈心空着。廊里有风，风过时，悬着的镜子一齐轻轻转动，镜面里的光便在廊壁上扫来扫去，扫过处，什么也不留。",
    exits: { north: "taixu/taixuxin", south: "taixu/canbeilin" }
});
this.set_npc("npc/taixu/jingzhongke", "npc/taixu/xuying", "npc/taixu/saobeizhe");
