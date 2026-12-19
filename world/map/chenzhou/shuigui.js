this.inherits(ROOM);
this.set({
    name: "水鬼祭坛",
    desc: "底舱的尽头忽然宽敞起来，像是一座被河水淹了半截的祭坛。坛上立着一尊无头石像，石像双臂环抱，捧着一口空空的石盆。石盆四周插满了残香，有的已经烧到了根，有的却还冒着一点将熄未熄的火头。祭坛的水面上，密密麻麻浮着一团团幽绿的灯，每一盏灯下都有一张模糊的脸，全都低着头，朝着坛心。坛心站着一个披蓑衣的影子。",
    exits: { south: "chenzhou/dicang" }
});
this.set_npc("npc/chenzhou/shuiguiwang");
