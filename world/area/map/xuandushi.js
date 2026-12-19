/* 玄都遗址 —— 被墟潮吞没的旧城，只余断壁与墟兽。 */
this.inherits(AREA);
this.set({
    id: "xuandushi",
    name: "玄都遗址",
    desc: "玄都曾是东陆最盛的仙城，一夜之间被墟潮吞没，只剩断壁残垣和街心的那口枯井。如今城墟里游荡着墟兽，风穿过空屋时会发出像人叹气的声响。",
    is_area: true,
    first: "xuandushi/waicheng",
    index: 2,
    room_path: "xuandushi/",
    is_public: true
});
this.map = [
    { n: "外城废墟", id: "xuandushi/waicheng", p: [0, 2], exits: ["n"] },
    { n: "墟市长街", id: "xuandushi/changjie", p: [0, 1], exits: ["n", "s"] },
    { n: "墟井", id: "xuandushi/xujing", p: [0, 0], exits: ["e", "s"] },
    { n: "南门祭台", id: "xuandushi/nantai", p: [1, 0] }
];
