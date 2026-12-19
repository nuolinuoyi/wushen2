/* 副本 v0.5：天元局（4000–4150） */
this.inherits(AREA);
this.set({
    id: "tianyuan", name: "天元局", first: "tianyuan/xingping", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 38000000000, pot: 38000000000, score: 100, room_path: "tianyuan/", ss_title: "入局",
    desc: "归墟的万盏灯照过之后，你抬起头，第一次真真切切看见了天。天不是穹顶，是一张摊开的棋枰：纵横十九道，道道是星光连起来的细线，棋子则是悬在线上的一颗颗星——有的亮着，有的早被提走，只余一个空落的交叉点，像一道没人来收的旧疤。枰边没有对手，只有无边无际的夜。偶尔「啪」的一声轻响，一颗星子落下来，钉进空位，夜便亮一分；又「啪」的一声，某一颗星被连根提走，夜便暗一分。人间说「天机不可泄露」，其实天机只是一盘下到一半的棋。棋枰正中那一点上坐着一个人，正拈着一枚白子，朝对面的空位微微抬了抬下巴：坐么？",
    drops: ["book/book#yizi_luotian", "book/book#tunzi_shiyuan_jue", "eq/tianyuan/zi", "eq/tianyuan/yi", "eq/tianyuan/xue", "eq/tianyuan/huan", "res/xingzi_shi", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "星坪", id: "tianyuan/xingping", p: [0, 3], exits: ["n"] },
    { n: "角劫", id: "tianyuan/jiaojiang", p: [0, 2], exits: ["n", "s"] },
    { n: "中腹", id: "tianyuan/zhongfu", p: [0, 1], exits: ["n", "s"] },
    { n: "天元", id: "tianyuan/tianyuan", p: [0, 0], exits: [] }
];
