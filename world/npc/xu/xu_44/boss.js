this.inherits(NPC);
this.set({
    name: "无字",
    desc: "它的手一直攥着，没松开过。它守在无字墟最深的地方，不喊，也不退。",
    title: "无字墟·守",
    gender: 0,
    age: 90,
    score: 400,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 21664,
    max_hp: 866565,
    prop: { gj: 6228, fy: 1246, mz: 3426, ds: 3426 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#wuzi_bai", "book/book#shui_jin", "eq/t12/jian", "eq/t12/wrist", "money/gold"];
