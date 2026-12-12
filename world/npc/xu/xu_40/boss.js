this.inherits(NPC);
this.set({
    name: "尽头",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在砂海尽头最深的地方，不喊，也不退。",
    title: "砂海尽头·守",
    gender: 0,
    age: 75,
    score: 310,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 6700,
    max_hp: 268003,
    prop: { gj: 1926, fy: 385, mz: 1059, ds: 1059 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_sha_ming", "book/book#wuzi_bai", "eq/t9/jian", "eq/t9/wrist", "money/gold"];
