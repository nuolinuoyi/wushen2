this.inherits(NPC);
this.set({
    name: "砂王",
    desc: "它比这里的东西都老，动一下，砂就落一层。它守在砂海最深的地方，不喊，也不退。",
    title: "砂海·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 307,
    max_hp: 12284,
    prop: { gj: 88, fy: 18, mz: 49, ds: 49 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_men_hou", "book/book#suo_jin", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
