/* 副本 v0.3：悬圃残苑（2450–2600） */
this.inherits(AREA);
this.set({
    id: "xuanpu", name: "悬圃残苑", first: "xuanpu/yuanmen", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 2550000000, pot: 2550000000, score: 100, room_path: "xuanpu/", ss_title: "护圃",
    desc: "悬圃早年是古修栽灵药的地方，整片苑子建在一块悬在半空的青石台上，台底无根，靠的是苑中一株老藤死死缠着崖壁。如今苑墙塌了半边，药畦里早已分不清哪是草、哪是精怪；那条老藤从台下一直攀到苑心，把守着药香的园丁也一同缠了进去——老园丁没能挣脱，索性就在土里扎了根，一年一年，把自己也养成了这苑子里最老的一味药。",
    drops: ["book/book#jiejiang_duanlan_jian", "book/book#yuding_xunxing_qi", "book/book#buzhou_yutian_jue", "eq/xuanpu/teng", "eq/xuanpu/yi", "eq/xuanpu/xue", "eq/xuanpu/huan", "res/xuanpu_guo", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "残苑门", id: "xuanpu/yuanmen", p: [0, 3], exits: ["n"] },
    { n: "药畦", id: "xuanpu/yaoji", p: [0, 2], exits: ["n", "s"] },
    { n: "藤廊", id: "xuanpu/tenglang", p: [0, 1], exits: ["n", "s"] },
    { n: "圃心", id: "xuanpu/puxin", p: [0, 0], exits: [] }
];
