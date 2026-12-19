/* 副本 8：幽泉血莲池（720–840） */
this.inherits(AREA);
this.set({
    id: "xuelian", name: "幽泉血莲池", first: "xuelian/zhandao", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 13000000, pot: 13000000, score: 100, room_path: "xuelian/", ss_title: "斩莲",
    desc: "幽泉渊底有一片水面，水色是暗红的，水中生着密密麻麻的血莲。莲是幽泉教第一代教主亲手所植，以血为引，以魂为肥，开的是花，养的是个不该活着的东西。教中弟子年年来此地收莲子，可近些年，下去的人越来越少了。",
    drops: ["book/book#jiuyou_shihun_dian", "book/book#youquan_fuling_suo", "book/book#jiuyou_chanhun_suo", "book/book#canyue_shixin_dao",
        "eq/xuelian/suo", "eq/xuelian/yi", "eq/xuelian/xue", "eq/xuelian/huan",
        "res/xuelian_zi", "res/mopo", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "血莲栈道", id: "xuelian/zhandao", p: [0, 3], exits: ["n"] },
    { n: "莲台", id: "xuelian/liantai", p: [0, 2], exits: ["n", "s"] },
    { n: "血池心", id: "xuelian/xuechixin", p: [0, 1], exits: ["n", "s"] },
    { n: "幽泉祭坛", id: "xuelian/jitan", p: [0, 0] }
];
