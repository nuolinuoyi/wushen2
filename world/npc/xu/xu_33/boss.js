this.inherits(NPC);
this.set({
    name: "船主",
    desc: "它守着一样东西，那样东西早就不在了。它守在矾楼浮船最深的地方，不喊，也不退。",
    title: "矾楼浮船·守",
    gender: 0,
    age: 70,
    score: 280,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2324,
    max_hp: 92967,
    prop: { gj: 668, fy: 134, mz: 368, ds: 368 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#wuzi_bai", "book/book#shui_jin", "eq/t8/jian", "eq/t8/wrist", "money/gold"];
