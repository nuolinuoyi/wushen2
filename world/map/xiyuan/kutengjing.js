this.inherits(ROOM);
this.set({
    name: "苦藤井",
    desc: "一口青石垒就的老井，井沿被磨出了一道道绳索勒出的深槽。井里没有水——往下一看，几丈深的井底长满了盘根错节的藤，藤蔓顺着井壁一路爬到井口，每一根梢头都挂着一粒拇指大的琥珀色汁珠，缓缓往下坠，坠到一半又被下方的藤尖接住。井边卧着几块被藤根挤裂的界碑，隐约能认出「药」字与「禁」字。",
    exits: { north: "xiyuan/yaowangtai", south: "xiyuan/yaopeng" }
});
this.set_npc("npc/xiyuan/shouyuan", "npc/xiyuan/shouyuan", "npc/xiyuan/yaoren");
