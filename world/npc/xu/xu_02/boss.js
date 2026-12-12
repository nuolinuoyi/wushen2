this.inherits(NPC);
this.set({
    name: "井底人",
    desc: "它的手一直攥着，没松开过。它守在枯井巷最深的地方，不喊，也不退。",
    title: "枯井巷·守",
    gender: 0,
    age: 30,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 50,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 44,
    max_hp: 1750,
    prop: { gj: 13, fy: 3, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#kou_feng", "book/book#mi_duo_ren", "eq/t0/jian", "eq/t0/wrist", "money/gold"];
