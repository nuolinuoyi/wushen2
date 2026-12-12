this.inherits(NPC);
this.set({
    name: "马贼头",
    desc: "它的手一直攥着，没松开过。它守在落雁渡最深的地方，不喊，也不退。",
    title: "落雁渡·守",
    gender: 0,
    age: 35,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 84,
    max_hp: 3358,
    prop: { gj: 24, fy: 5, mz: 13, ds: 13 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_ban_bu", "book/book#yao_sheng", "eq/t1/jian", "eq/t1/wrist", "money/gold"];
