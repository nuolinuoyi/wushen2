this.inherits(ROOM);
this.set({
    name: "星市",
    desc: "一条旧时的长街，两侧的铺面塌了大半，只剩门框和半截招牌。奇怪的是街面上摆着许多早已朽烂的摊子，摊上还零零散散搁着些小玩意儿：铜镜、纸鸢、断了弦的琵琶，全都蒙着一层星砂似的细灰。风从空铺子里穿过，把这几条街吹得呜呜响，那声音忽高忽低，细听之下竟像有人在很远处，一声一声念着星宿的名字。",
    exits: { north: "ziwei/neiyuan", south: "ziwei/waiyuan" }
});
this.set_npc("npc/ziwei/xinglang", "npc/ziwei/xinglang", "npc/ziwei/xunxing");
