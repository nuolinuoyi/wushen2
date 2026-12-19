/* 副本 v0.3：紫微墟（2600–2800） */
this.inherits(AREA);
this.set({
    id: "ziwei", name: "紫微墟", first: "ziwei/waiyuan", is_copy: true, is_show: true,
    is_diffi: true, expend: 10, exp: 3400000000, pot: 3400000000, score: 100, room_path: "ziwei/", ss_title: "朝垣",
    desc: "紫微墟是一座城，也是一幅画在地上的星图。古时的观星者把最后一座城垣按周天方位排了街巷，夜里无云时抬头看天，天上有星子连成的垣，低头看地，地上有屋舍连成的垣，两下里遥遥对着，分毫不差。城荒了之后屋瓦塌尽，偏偏街巷的走向还写着——风穿过空巷，吹出来的声音竟是一声一声的星名。",
    drops: ["book/book#zhoutian_chanxing_suo", "book/book#tunxu_shijie_jue", "eq/ziwei/dao", "eq/ziwei/yi", "eq/ziwei/xue", "eq/ziwei/huan", "res/ziwei_sha", "st/xuanjing", "st/wudaoshi"]
});
this.map = [
    { n: "外垣", id: "ziwei/waiyuan", p: [0, 3], exits: ["n"] },
    { n: "星市", id: "ziwei/xingshi", p: [0, 2], exits: ["n", "s"] },
    { n: "内垣", id: "ziwei/neiyuan", p: [0, 1], exits: ["n", "s"] },
    { n: "天垣", id: "ziwei/tianyuan", p: [0, 0], exits: [] }
];
