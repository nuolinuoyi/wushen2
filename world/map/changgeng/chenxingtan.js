this.inherits(ROOM);
this.set({
    name: "沉星滩",
    desc: "一片黑沙浅滩，滩上落的不是贝壳，是一颗一颗指节大小的星屑，星屑半沉在沙里，踩上去会发出极轻的「咯」的一声，像踩碎了一粒冰。潮水一涨一落，总有几颗星屑被浪推上来，又卷回去，来回磨得圆润。滩心卧着一块巨大的陨石，石面焦黑，裂开的口子里却透出温柔的白光，照见周围一圈沙地上留着密密麻麻的脚印——脚印有大有小，都是走到这里，忽然停住，转头看向那块石头。再往北去，水面宽阔起来，一条旧船泊在滩头，船头那点星纹在夜里轻轻亮着。",
    exits: { north: "changgeng/changgengzhou", south: "changgeng/xingdukou" }
});
this.set_npc("npc/changgeng/chenxingmei", "npc/changgeng/daiduke", "npc/changgeng/chengzhouweng");