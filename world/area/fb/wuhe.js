/* 副本 v0.7：无何乡（6600–6800） */
this.inherits(AREA);
this.set({
    id: "wuhe", name: "无何乡", first: "wuhe/kongbaidi", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 1820000000000, pot: 1820000000000, score: 100, room_path: "wuhe/", ss_title: "无何",
    desc: "归鹤岭的山脊走到尽头，松风忽然停了。再往前，脚下的路还在，可路两旁什么也没有——没有树，没有草，没有山，也没有云。天是空白的，地是空白的，连远近都分不出来，走上半天，回头看，来路已经淡成一片白，好像从来没有走过。这里叫无何乡。乡里没有昼夜，也没有风，四下静得能听见自己心跳；可有时候，又会忽然听见一点极轻的声音，像有人在自己耳边轻轻翻了一页纸——回头看，什么也没有。据说这乡原本是有的，只是住在这里的人把什么都忘了，忘得久了，乡也就跟着空了。",
    drops: ["book/book#wuhe_tunxu_jue", "book/book#wuhe_chansi_suo", "eq/wuhe/suo", "eq/wuhe/yi", "eq/wuhe/xue", "eq/wuhe/huan", "res/wuhe_chen", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "空白地", id: "wuhe/kongbaidi", p: [0, 3], exits: ["n"] },
    { n: "无影街", id: "wuhe/wuyingjie", p: [0, 2], exits: ["n", "s"] },
    { n: "空井巷", id: "wuhe/kongjingxiang", p: [0, 1], exits: ["n", "s"] },
    { n: "无何心", id: "wuhe/wuhexin", p: [0, 0], exits: [] }
];
