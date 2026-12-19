this.inherits(ROOM);
this.set({
    name: "幽泉渊口",
    desc: "渊口像一只张开的嘴，黑漆漆地朝上望。渊壁渗下来的水带着一股说不清的甜腥气，滴在木栈道上，木板被蚀得坑坑洼洼。渊口一侧搭着一个小小的草棚，棚下挂着一盏绿纸灯笼，灯笼底下坐着一个看不清面孔的老婆子——江湖人都叫她鬼市婆，她那里什么都买得到，只是价钱从来不说两遍。东边一座歪歪斜斜的黑漆大殿便是幽泉殿。",
    exits: { west: "guanyun/wufangdu", north: "youquan/xuelianzhandao", east: "youquan/youquandian" }
});
this.no_fight = true;
this.set_npc("npc/youquan/guishipo");
