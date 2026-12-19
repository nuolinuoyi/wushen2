this.inherits(ROOM);
this.set({
    name: "古道口",
    desc: "雪没到脚踝，踩下去发出沉闷的咯吱声。古道的石板冻得发青，石缝里填着冰。道旁一面破旗插在雪里，旗面早已冻成硬块，只剩一角在风里微微地颤，旗上那个「镇」字，被冰霜封得依稀可辨。远处的雪原上，几处雪堆的轮廓隐约像是人形，一动不动，风一吹就落下一层白。",
    exits: { north: "shuanghaigu/dongguyi" }
});
this.set_npc("npc/shuanghaigu/shuanghaibing", "npc/shuanghaigu/shuanghaibing", "npc/shuanghaigu/bingpo");
