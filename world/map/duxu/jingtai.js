this.inherits(ROOM);
this.set({
    name: "照心镜",
    desc: "悬空廊的尽头是一方悬在高处的镜台，台上立着一面两丈高的水镜，镜面不是铜也不是玉，只是一汪平立不流的水。你从镜前走过，镜里映出的却不是你的样子，而是你一路走来的样子：青芜镇的巷口、玄都的残垣、问天崖的云、紫微墟的星市，一段一段，在镜子里慢慢过去。镜子后面是一道更窄的桥。",
    exits: { north: "duxu/duxutai", south: "duxu/xulang" }
});
this.set_npc("npc/duxu/kongshou", "npc/duxu/kongshou", "npc/duxu/jieyin");
