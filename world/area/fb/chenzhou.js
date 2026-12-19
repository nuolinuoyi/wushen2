/* 副本 2：湫水沉舟（80–200） */
this.inherits(AREA);
this.set({
    id: "chenzhou", name: "湫水沉舟", first: "chenzhou/qiantan", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 550000, pot: 550000, score: 100, room_path: "chenzhou/", ss_title: "渡魂",
    desc: "湫水上下游的人都记得那场翻船。六十年前的一个雨夜，一艘满载灯油与香料的商船在渡口下游撞上暗礁，连人带货沉进了河底。自那以后，每逢阴雨，河面上便浮起一盏盏幽绿的灯，灯下隐约有一个披着蓑衣的影子，站在水面上数人头。",
    drops: ["book/book#liushuang_shisanjian", "book/book#duanyue_daofa", "book/book#qingming_tuna",
        "eq/chenzhou/dao", "eq/chenzhou/yi", "eq/chenzhou/xue", "eq/chenzhou/huan",
        "res/chenmu", "res/qingzhu_xin", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "浅滩", id: "chenzhou/qiantan", p: [0, 3], exits: ["n"] },
    { n: "沉船甲板", id: "chenzhou/jiaban", p: [0, 2], exits: ["n", "s"] },
    { n: "底舱", id: "chenzhou/dicang", p: [0, 1], exits: ["n", "s"] },
    { n: "水鬼祭坛", id: "chenzhou/shuigui", p: [0, 0] }
];
