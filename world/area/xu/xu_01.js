this.inherits(AREA);
this.set({
    id: "xu_01",
    name: "落砂坳",
    desc: "星砂在这里积了半人深，踩下去会陷。有人说这里原本是一座村子，后来被砂盖住了。\n砂底下还有东西在动。",
    score: 50,
    first: "xu/xu_01/entry",
    is_show: true,
    is_copy: true,
    expend: 10,
    index: 0,
    exp: 300,
    pot: 300,
    room_path: "xu/xu_01/",
    ss_title: "拾砂人"
});
this.map = [
    { n: "坳口", id: "xu/xu_01/entry", p: [0, 0], exits: ["n"] },
    { n: "砂窝", id: "xu/xu_01/pit", p: [0, -1], exits: ["n", "s"] },
    { n: "坳底", id: "xu/xu_01/bottom", p: [0, -2], exits: ["s"] }
];
this.drops = ["eq/t0/jian", "eq/t0/cloth", "res/bone", "money/gold"];
