/* 朔风古道 —— 北去玄都的旧驿道，风雪不绝。 */
this.inherits(AREA);
this.set({
    id: "shuofeng",
    name: "朔风古道",
    desc: "古道是玄都旧城通往外界的唯一一条石铺官道，如今只剩风雪的脚步声。道旁每隔十里立着一座镇北军的石垒，石垒早被冻裂，缝里插着不知谁留下的断戟。",
    is_area: true,
    first: "shuofeng/gudaokou",
    index: 1,
    room_path: "shuofeng/",
    is_public: true
});
this.map = [
    { n: "古道口", id: "shuofeng/gudaokou", p: [0, 2], exits: ["n"] },
    { n: "冻骨驿", id: "shuofeng/dongguyi", p: [0, 1], exits: ["n", "s"] },
    { n: "风雪关", id: "shuofeng/fengxueguan", p: [0, 0], exits: ["s", "e"] }
];
