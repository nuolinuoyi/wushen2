this.inherits(NPC);
this.set({
    name: "塔主",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在灰塔塔顶最深的地方，不喊，也不退。",
    title: "灰塔塔顶·守",
    gender: 0,
    age: 60,
    score: 220,
    family: FAMILIES.MONSTER,
    level: 3450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1263,
    max_hp: 50527,
    prop: { gj: 363, fy: 73, mz: 200, ds: 200 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_xue_re", "book/book#fu_kong", "eq/t6/jian", "eq/t6/wrist", "money/gold"];
