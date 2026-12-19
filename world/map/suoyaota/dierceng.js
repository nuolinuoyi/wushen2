this.inherits(ROOM);
this.set({
    name: "第二层",
    desc: "第二层比第一层更窄，塔壁上的铁栅栏已经锈断了，断口朝外卷着，像是有什么东西从里头硬生生撞出来的。这一层的铜镜碎了，碎片散了一地，每一片碎片里都映着一点忽明忽暗的光。塔的梁上垂下几条粗大的铁链，链条在半空里轻轻摇晃着，发出一种抓挠骨头似的干燥声响。角落里，有一团巨大的黑影正缓缓盘起来。",
    exits: { north: "suoyaota/tading", south: "suoyaota/diyiceng" }
});
this.set_npc("npc/suoyaota/yaojiao", "npc/suoyaota/yaojiao", "npc/suoyaota/qiuyou");
