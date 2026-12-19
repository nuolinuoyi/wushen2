this.inherits(ROOM);
this.set({
    name: "内垣",
    desc: "街巷在这里收拢成一个规整的内城，四面都以九尺高的石墙围住，墙上洞开着七个门洞，门洞的位置正合天枢、天璇、天玑、天权、玉衡、开阳、摇光七位。每个门洞的顶上各嵌着一粒拳头大的夜明珠，只是如今只剩三粒还亮着，其余四粒早已黯淡。进了内城，脚下的石板渐渐分了色，深青、浅青、暗金，一格一格铺成一张平铺在地的星图。",
    exits: { north: "ziwei/tianyuan", south: "ziwei/xingshi" }
});
this.set_npc("npc/ziwei/xunxing", "npc/ziwei/xunxing", "npc/ziwei/xuwei");
