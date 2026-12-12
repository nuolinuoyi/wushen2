this.inherits(NPC);
this.set({
    name: "缄默者",
    desc: "它的手一直攥着，没松开过。它守在灰塔三层最深的地方，不喊，也不退。",
    title: "灰塔三层·守",
    gender: 0,
    age: 45,
    score: 130,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 182,
    max_hp: 7293,
    prop: { gj: 52, fy: 10, mz: 29, ds: 29 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#qun_sha", "book/book#xue_wei", "eq/t3/jian", "eq/t3/wrist", "money/gold"];
