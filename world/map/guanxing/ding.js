this.inherits(ROOM);
this.set({
    name: "观星顶",
    desc: "观星台最高的地方只剩下一圈残缺的白石围栏，围栏内是一片露天的圆台，台面上什么都没铺，裸着青石，青石里嵌满星砂，像一整片凝固的夜空。站在这里四望，玄都内城的断壁残垣尽收眼底，再远处便是那道看不真切的问天古道。风很大，吹得人衣袂猎猎，可风里听不见一点声音，仿佛连风走到这里都得放轻了步子。",
    exits: { south: "guanxing/xingtu" }
});
this.set_npc("npc/guanxing/yinghuo");
