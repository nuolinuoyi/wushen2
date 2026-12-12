this.inherits(NPC);
this.set({
    name: "眼兽",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在砂眼最深的地方，不喊，也不退。",
    title: "砂眼·守",
    gender: 0,
    age: 70,
    score: 280,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2746,
    max_hp: 109844,
    prop: { gj: 790, fy: 158, mz: 434, ds: 434 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#quan_kong", "book/book#shou_quan", "eq/t8/jian", "eq/t8/wrist", "money/gold"];
