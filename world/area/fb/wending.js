/* 副本 v0.6：问鼎台（5800–6000，组队副本） */
this.inherits(AREA);
this.set({
    id: "wending", name: "问鼎台", first: "wending/dingmen", is_copy: true, is_show: true,
    is_diffi: true, is_multi: true, expend: 10, exp: 540000000000, pot: 540000000000, score: 100, room_path: "wending/", ss_title: "问鼎",
    desc: "万仞心的浅窟里抬起头来，云层裂开一线，云上头竟不是天，是一座城。城不悬空，是筑在一整座更巨的山顶，山从云里长出来，山体绕着一道一道的石阶盘旋而上，阶面被岁月磨得温润，像一圈圈缠在山腰上的旧索。石阶起点立着九道鼎门，门柱是九尊无耳的青铜大鼎，鼎身空着，鼎腹内却凝着一层薄薄的旧铜锈，锈色发白。山风自下而上吹来，铜鼎里一齐发出低低的嗡鸣，像整座山在问每一个走上阶来的人同一句话：「你，担得起么？」",
    drops: ["book/book#zhending_jian_jing", "book/book#baoyi_wending_jing", "book/book#pengding_tunyuan_jue", "book/book#wending_zhanchendao", "book/book#jiuding_xuangang_suo", "eq/wending/shuo", "eq/wending/yi", "eq/wending/xue", "eq/wending/huan", "res/wending_tong", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "鼎门", id: "wending/dingmen", p: [0, 3], exits: ["n"] },
    { n: "九鼎阶", id: "wending/jiudingjie", p: [0, 2], exits: ["n", "s"] },
    { n: "问鼎坪", id: "wending/wendingping", p: [0, 1], exits: ["n", "s"] },
    { n: "问鼎心", id: "wending/wendingxin", p: [0, 0], exits: [] }
];