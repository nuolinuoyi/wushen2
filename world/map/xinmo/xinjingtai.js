this.inherits(ROOM);
this.set({
    name: "心镜台",
    desc: "云里浮着一面巨大无比的水镜，镜面平得没有一丝波纹。镜中映出的不是你的模样，而是你一路走来的那些岔路——每一条你曾犹豫过的岔路，镜里都有一个你，走上了另一条。镜边站着一个与你一般高的影子，手里拎着和你一样的兵刃，见你望过去，竟微微一笑，抬刃指向镜中某个模糊的方向。",
    exits: { north: "xinmo/jieyunding", south: "xinmo/wentianya" }
});
this.set_npc("npc/xinmo/wangnian", "npc/xinmo/wangnian", "npc/xinmo/xinmoying");
