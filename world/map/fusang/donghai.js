this.inherits(ROOM);
this.set({
    name: "东海崖",
    desc: "一片赭红色的海崖，崖石被海风和日头磨得发烫，低头看去，黑沉沉的海水拍在崖脚，溅起的浪花也是淡金色的。崖边生着几丛细长的赤草，草叶上挂着干了的盐粒，风一吹便沙沙地响。海的极远处有一团光，亮得人睁不开眼；光里隐隐立着一株极大的影子，枝杈向四面八方伸开，撑满了半边天。崖边石上刻着两个古字：「向东。」",
    exits: { north: "fusang/rixia" }
});
this.set_npc("npc/fusang/chiyu", "npc/fusang/chiyu", "npc/fusang/chiyu");
