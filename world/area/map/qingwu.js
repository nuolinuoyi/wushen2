/* 青芜镇 —— 东陆边陲小镇，青石老街，镇东一座叩玄台。 */
this.inherits(AREA);
this.set({
    id: "qingwu",
    name: "青芜镇",
    desc: "青芜镇不大，一条青石老街从镇口通到北头，街边药铺的草香混着渡口的湿气。镇东的叩玄台据说能照见修行人的道心，是东陆散修人人都会来的地方。",
    is_area: true,
    first: "qingwu/zhenkou",
    index: 0,
    room_path: "qingwu/",
    is_public: true
});
this.map = [
    { n: "镇口", id: "qingwu/zhenkou", p: [0, 0], exits: ["n", "e", "s", "w"] },
    { n: "青芜老街", id: "qingwu/laojie", p: [0, -1], exits: ["n", "s"] },
    { n: "青芜药铺", id: "qingwu/yaopu", p: [0, -2] },
    { n: "叩玄台", id: "qingwu/kouxuantai", p: [1, 0] },
    { n: "湫水渡", id: "qingwu/qiushuidu", p: [-1, 0] },
    { n: "竹林口", id: "qingwu/zhulinli", p: [0, 1] }
];
