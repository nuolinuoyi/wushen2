this.inherits(ROOM);
this.set({
    name: "千尺栈",
    desc: "一条贴着绝壁悬空凿出来的石栈，只容一人侧身而行，外沿没有栏杆，脚下就是望不见底的云雾。栈道是当年一锤一锤凿出来的，石壁上留着密密麻麻的凿痕，凿到拐角处，石壁上会忽然凹进去一块，那是凿壁的人歇脚的地方，凹处积着灰，灰里埋着半截啃剩的干粮。栈道半腰横着一根早已朽坏的旧木梁，梁上系着几股断了的粗绳，绳头垂在半空，被山风吹得轻轻打转；风从崖下往上卷，卷起一片白茫茫的雾气，雾里隐约传来凿石的声音——笃、笃、笃，一声一声，不急不缓，像从来就没有停过。",
    exits: { north: "wanren/wuzibei", south: "wanren/bijiao" }
});
this.set_npc("npc/wanren/xuanzhanyuan", "npc/wanren/zaobike", "npc/wanren/shoubeiwen");