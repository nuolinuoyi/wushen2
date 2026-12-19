/* 副本 14：西苑荒圃（1150–1300） */
this.inherits(AREA);
this.set({
    id: "xiyuan", name: "西苑荒圃", first: "xiyuan/pumen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 95000000, pot: 95000000, score: 100, room_path: "xiyuan/", ss_title: "司苑",
    desc: "西苑原是旧朝太医院的药圃，三百亩薄田里种着天下拢来的奇花异草。宫城陷落那日没人顾得上锁园门，药草便自己长，一长就是几十年——藤蔓爬过了墙头，根须拱开了石阶，整座荒圃活成了一张会呼吸的嘴。夜里从外头看，园子里的萤火一明一灭，像无数只眼睛在叶缝里数着过路的人。",
    drops: ["book/book#chunfeng_huayu_zhang", "book/book#liuxing_zhuiyue_zhen",
        "eq/xiyuan/suo", "eq/xiyuan/yi", "eq/xiyuan/xue", "eq/xiyuan/huan",
        "res/kuteng", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "荒圃门", id: "xiyuan/pumen", p: [0, 3], exits: ["n"] },
    { n: "药棚", id: "xiyuan/yaopeng", p: [0, 2], exits: ["n", "s"] },
    { n: "苦藤井", id: "xiyuan/kutengjing", p: [0, 1], exits: ["n", "s"] },
    { n: "药王台", id: "xiyuan/yaowangtai", p: [0, 0] }
];
