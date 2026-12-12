this.inherits(NPC);
this.set({
    name: "仓守",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在旧仓最深的地方，不喊，也不退。",
    title: "旧仓·守",
    gender: 0,
    age: 30,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 200,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 49,
    max_hp: 1953,
    prop: { gj: 14, fy: 3, mz: 8, ds: 8 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#da_zhuang", "book/book#zhi_fa_gun", "eq/t0/jian", "eq/t0/wrist", "money/gold"];
