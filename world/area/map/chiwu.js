/* 赤梧山 —— 赤岩如烧，炉火千年不熄。 */
this.inherits(FAMILY_AREA);
this.set({
    id: "chiwu",
    name: "赤梧山",
    desc: "赤梧山整座山都是一块被地火烤红的大石，远看像一株倒立烧着的梧桐。山道两侧都是锻造坊，叮叮当当的锤声从山脚响到山顶，风里带着铁锈和硫磺的味道。",
    sp: "力即是道，刀、枪、棍、掌四路并修，以战养战",
    first: "chiwu/shanmen",
    is_area: true,
    index: 2,
    room_path: "chiwu/",
    family: "CHIWU"
});
this.map = [
    { n: "赤梧山门", id: "chiwu/shanmen", p: [0, 3], exits: ["n"] },
    { n: "演武坪", id: "chiwu/yanwuping", p: [0, 2], exits: ["n", "s", "e", "w"] },
    { n: "赤梧殿", id: "chiwu/chiwudian", p: [0, 1] },
    { n: "熔炉", id: "chiwu/ronglu", p: [1, 2] },
    { n: "试炼洞口", id: "chiwu/shiliandongkou", p: [-1, 2] }
];
