this.inherits(NPC);
this.set({
    name: "风主",
    desc: "它的手一直攥着，没松开过。它守在落雁风场最深的地方，不喊，也不退。",
    title: "落雁风场·守",
    gender: 0,
    age: 65,
    score: 250,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2199,
    max_hp: 87942,
    prop: { gj: 632, fy: 126, mz: 348, ds: 348 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#ta_nei_wu_sheng", "book/book#mi_bu_liu_ying", "eq/t7/jian", "eq/t7/wrist", "money/gold"];
