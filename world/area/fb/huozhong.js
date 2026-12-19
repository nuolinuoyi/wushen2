/* 副本 17：劫火废京（1600–1800） */
this.inherits(AREA);
this.set({
    id: "huozhong", name: "劫火废京", first: "huozhong/huomen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 380000000, pot: 380000000, score: 100, room_path: "huozhong/", ss_title: "焚京",
    desc: "玄都陷落的那一夜，天火是从内城正中烧起来的，先烧宫城，再烧长街，最后烧到外城的门楼。火整整烧了七七四十九日，把一座三百年的京城烧成了一副焦黑的骨架。怪的是火灭了之后城并没有凉透：灰里埋着的余烬还红着，烧塌的屋檐下还立着人形的灰傀，连御河桥下的水都是温的。城门口那两扇宫门被烧得只剩一截门轴，轴上的焦痕摸上去还有余温——传说旧朝最后一位国主就钉在这里，被火一遍遍烧，也一遍遍从灰里长回来。",
    drops: ["book/book#liuying_zhuihun_qiang", "book/book#tunri_shixing_jue", "book/book#dameng_zhanchou_dao",
        "eq/huozhong/dao", "eq/huozhong/yi", "eq/huozhong/xue", "eq/huozhong/huan",
        "res/jiehuo_tan", "st/xuanjing", "st/wudaoshi", "st/yuanjing"]
});
this.map = [
    { n: "火门", id: "huozhong/huomen", p: [0, 3], exits: ["n"] },
    { n: "余烬长街", id: "huozhong/yujin", p: [0, 2], exits: ["n", "s"] },
    { n: "御河桥", id: "huozhong/shiqiao", p: [0, 1], exits: ["n", "s"] },
    { n: "不化宫门", id: "huozhong/gongmen", p: [0, 0] }
];
