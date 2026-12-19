/* 副本 18：问天古道（1800–2000） */
this.inherits(AREA);
this.set({
    id: "wentianlu", name: "问天古道", first: "wentianlu/shanmen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 560000000, pot: 560000000, score: 100, room_path: "wentianlu/", ss_title: "问天",
    desc: "玄都废墟以北，一条青石古道贴着山脊一路盘旋向上，没人知道它修于何年，只知道每一级石阶都被磨得极平极亮，像有千万人从这里走过。走过这条路的人说，越往上走，脚下的石阶越少，到后来只剩云雾托着脚底；走到尽头时，天就近得能伸手碰到——那里站着一个等你的人，你走到他面前才会发现，他长得跟你很像，是走在这条路上时把什么东西落在半途的你。",
    drops: ["book/book#xingyun_huanying_bu", "book/book#fuhai_fantian_zhang", "book/book#zhoutian_xingyun_jian", "book/book#jieyu_buzhou_jing",
        "eq/wentian/jian", "eq/wentian/yi", "eq/wentian/xue", "eq/wentian/huan",
        "res/wentian_shi", "st/xuanjing", "st/wudaoshi", "st/yuanjing"]
});
this.map = [
    { n: "古道口", id: "wentianlu/shanmen", p: [0, 3], exits: ["n"] },
    { n: "断碑坡", id: "wentianlu/duanbei", p: [0, 2], exits: ["n", "s"] },
    { n: "云开处", id: "wentianlu/yunkai", p: [0, 1], exits: ["n", "s"] },
    { n: "问天台", id: "wentianlu/wentiangtai", p: [0, 0] }
];
