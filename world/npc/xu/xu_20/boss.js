this.inherits(NPC);
this.set({
    name: "井主",
    desc: "它的手一直攥着，没松开过。它守在灰塔深井最深的地方，不喊，也不退。",
    title: "灰塔深井·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 423,
    max_hp: 16930,
    prop: { gj: 122, fy: 24, mz: 67, ds: 67 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#lie_gu", "book/book#shuai", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
