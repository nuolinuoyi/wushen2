/* 副本 v0.3：云梦泽（2150–2300） */
this.inherits(AREA);
this.set({
    id: "yunmeng", name: "云梦泽", first: "yunmeng/wujin", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 1350000000, pot: 1350000000, score: 100, room_path: "yunmeng/", ss_title: "破蜃",
    desc: "云梦泽说是九百里，其实没人量过——雾一起，九百里和九步路差不多。雾里常现城郭，砖瓦飞檐、车马人烟，样样齐整，可你若提着胆子走近，踩进去的只是一脚滩涂和半鞋泥。泽心水面比别处平，平得像一面被人时时擦着的镜子；镜子里映着一座楼，楼里有人凭栏坐着，等你顺着那点倒影一步步走过去。",
    drops: ["book/book#bengshi_liebei_gun", "book/book#huifeng_luoyan_bu", "eq/yunmeng/ling", "eq/yunmeng/yi", "eq/yunmeng/xue", "eq/yunmeng/huan", "res/mengze_lian", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "雾津口", id: "yunmeng/wujin", p: [0, 3], exits: ["n"] },
    { n: "水镜台", id: "yunmeng/shuijing", p: [0, 2], exits: ["n", "s"] },
    { n: "折楼影", id: "yunmeng/zhelou", p: [0, 1], exits: ["n", "s"] },
    { n: "蜃楼心", id: "yunmeng/loushen", p: [0, 0], exits: [] }
];
