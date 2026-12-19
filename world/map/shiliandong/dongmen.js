this.inherits(ROOM);
this.set({
    name: "洞门",
    desc: "石洞的入口热得像刚揭开的蒸笼，洞壁上凝着一层暗红的烟灰。地上散着几件被烧卷了口的旧兵器，刃口早已钝了，柄上缠的布却还是新的。洞深处传来一阵阵沉闷的敲击声，不紧不慢，像是有什么东西正在里面锻打。",
    exits: { north: "shiliandong/shijianping" }
});
this.set_npc("npc/shiliandong/shikui", "npc/shiliandong/shikui", "npc/shiliandong/chilinxi");
