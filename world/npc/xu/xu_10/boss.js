this.inherits(NPC);
this.set({
    name: "影",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在无声巷最深的地方，不喊，也不退。",
    title: "无声巷·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 106,
    max_hp: 4235,
    prop: { gj: 30, fy: 6, mz: 17, ds: 17 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#san_dian_yu", "book/book#luo_dian", "eq/t2/jian", "eq/t2/wrist", "money/gold"];
