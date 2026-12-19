this.inherits(ROOM);
this.set({
    name: "沉露廊",
    desc: "长廊两侧的石栏上凝着一层水汽，落了六百年，露水早该干了，手摸上去却还是凉的。廊顶的横梁每隔几步便垂下一盏宫灯，纸罩黄了，灯火却一盏不少地亮着，青白的光落在廊面上，照出一行行极浅的鞋印——外朝的、内朝的，全都朝着长廊尽头那个方向去。",
    exits: { north: "yujie/chaotang", south: "yujie/changmen" }
});
this.set_npc("npc/yujie/gongdeng", "npc/yujie/gongdeng", "npc/yujie/chaochen");
