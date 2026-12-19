this.inherits(ROOM);
this.set({
    name: "钟心",
    desc: "地穴最深处是一方圆形石室，室顶空落落地开着，能望见头顶那片静止的湖水。一口三丈高的青铜巨钟倒悬在石室正中，钟口朝下，离地不过三尺，钟身上密密匝匝铸满了铭文，一个也念不出声。钟下盘着一个人影，青布包头，膝上横着撞钟杵，听见你来也不动——只是缓缓抬起了脸。",
    exits: { south: "bishui/zhongting" }
});
this.set_npc("npc/bishui/yapo");
