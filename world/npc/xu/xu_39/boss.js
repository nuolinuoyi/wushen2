this.inherits(NPC);
this.set({
    name: "绝壁主",
    desc: "它守着一样东西，那样东西早就不在了。它守在落雁绝壁最深的地方，不喊，也不退。",
    title: "落雁绝壁·守",
    gender: 0,
    age: 75,
    score: 310,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 5667,
    max_hp: 226682,
    prop: { gj: 1629, fy: 326, mz: 896, ds: 896 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_an_shang", "book/book#mi_men_hou", "eq/t9/jian", "eq/t9/wrist", "money/gold"];
