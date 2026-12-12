this.inherits(NPC);
this.set({
    name: "塔魂",
    desc: "它比这里的东西都老，动一下，砂就落一层。它守在灰塔之巅最深的地方，不喊，也不退。",
    title: "灰塔之巅·守",
    gender: 0,
    age: 85,
    score: 370,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 12386,
    max_hp: 495454,
    prop: { gj: 3561, fy: 712, mz: 1959, ds: 1959 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#ta_xia", "book/book#mi_duo_ren", "eq/t11/jian", "eq/t11/wrist", "money/gold"];
