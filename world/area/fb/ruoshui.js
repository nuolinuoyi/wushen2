/* 副本 v0.4：弱水（3600–3800） */
this.inherits(AREA);
this.set({
    id: "ruoshui", name: "弱水", first: "ruoshui/ruoshuijin", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 21000000000, pot: 21000000000, score: 100, room_path: "ruoshui/", ss_title: "涤尘",
    desc: "钧天阙之后是一条横贯东西的黑水，水极弱，弱到鹅毛落上去也要沉，连影子映在水面上都托不住，会一点一点往里陷。本地人叫它弱水，也叫它「照心河」：凡是走上渡口的人，都能在水里看见自己，可水里那个并不是你如今的样子，是你这一路走来的路上丢下的东西——丢下的旧衣裳、丢下的旧名字、丢下的人。水面上漂着一层灰白的沫子，踩上去勉勉强强能走；渡口那块旧碑上刻着一行字：「过来的人，先洗一遍自己。」",
    drops: ["book/book#doubing_huitian_qiang", "book/book#daohai_fanjiang_gun", "eq/ruoshui/dao", "eq/ruoshui/yi", "eq/ruoshui/xue", "eq/ruoshui/huan", "res/ruoshui_jing", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "弱水津", id: "ruoshui/ruoshuijin", p: [0, 3], exits: ["n"] },
    { n: "沉影滩", id: "ruoshui/chenyingtan", p: [0, 2], exits: ["n", "s"] },
    { n: "浮沫洲", id: "ruoshui/fumo", p: [0, 1], exits: ["n", "s"] },
    { n: "水心镜", id: "ruoshui/shuixinjing", p: [0, 0], exits: [] }
];
