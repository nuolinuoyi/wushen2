/* 副本 10：玄都外城（900–1000） */
this.inherits(AREA);
this.set({
    id: "xuandu", name: "玄都外城", first: "xuandu/waicheng", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 18000000, pot: 18000000, score: 100, room_path: "xuandu/", ss_title: "叩玄",
    desc: "玄都城的废墟如今是墟兽的巢穴。城墟中央那口玉井底下，镇着当年吞没整座城的东西。镇它的人早已化作尘埃，镇它的封印也薄得像一层纸。每当井底的光亮得厉害一些，城里的墟兽就会发狂，像是听见了主子的唤声。",
    drops: ["book/book#qingming_wentian_jian", "book/book#jiuyou_shitian", "book/book#taiwei_wenxin_pian",
        "eq/xuandu/jian", "eq/xuandu/yi", "eq/xuandu/xue", "eq/xuandu/huan",
        "res/xuhe", "res/shuanggu", "st/xuanjing", "st/wudaoshi", "st/yuanjing"]
});
this.map = [
    { n: "外城废墟", id: "xuandu/waicheng", p: [0, 3], exits: ["n"] },
    { n: "长街", id: "xuandu/changjie", p: [0, 2], exits: ["n", "s"] },
    { n: "墟井", id: "xuandu/xujing", p: [0, 1], exits: ["n", "s"] },
    { n: "南门祭台", id: "xuandu/nantai", p: [0, 0] }
];
