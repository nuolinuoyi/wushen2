this.inherits(ROOM);
this.set({
    name: "烛龙祠",
    desc: "一座小小的祠，祠门大开，里面没有神像，只有一根极粗极长的蜡烛，从殿心一直立到屋顶，烛身刻满了细密的横纹，一纹便是一夜。蜡烛早已烧去大半，烛泪在烛台上堆成一座小小的山；烛火却还亮着，只有豆大一点，不摇不晃，像一只闭不上的眼。祠的四壁垂着无数细绳，绳上系着大小不一的旧铜铃，铃舌都被取走了，风过时只见铃动，不闻铃响。",
    exits: { north: "changye/changyexin", south: "changye/wuxiaojie" }
});
this.set_npc("npc/changye/zhulongzhu", "npc/changye/shizhue", "npc/changye/wuxiaoke");
