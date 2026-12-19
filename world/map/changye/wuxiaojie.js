this.inherits(ROOM);
this.set({
    name: "无晓街",
    desc: "一条长得看不见尽头的青石街，两侧是紧闭的铺面，门板一扇扇上了闩，门楣上挂着的招牌被夜气浸得发黑，字迹只勉强认得出个轮廓。街边的灯尽了数，每一盏都熄着；只有街心每隔十步嵌着一块半透明的青石，透出一点极弱的冷光，照着路面，也照着路面上那些不知多少年前踩出来的旧脚印。这里没有鸡鸣，没有炊烟，连风都走得极轻，仿佛怕惊着什么。",
    exits: { north: "changye/zhulongci", south: "changye/genglou" }
});
this.set_npc("npc/changye/wuxiaoke", "npc/changye/wuxiaoke", "npc/changye/shizhue");
