this.inherits(NPC);
this.set({
    name: "桥鬼",
    desc: "它守着一样东西，那样东西早就不在了。它守在断桥最深的地方，不喊，也不退。",
    title: "断桥·守",
    gender: 0,
    age: 30,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 120,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 46,
    max_hp: 1840,
    prop: { gj: 13, fy: 3, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#zhan_qi", "book/book#xue_sha", "eq/t0/jian", "eq/t0/wrist", "money/gold"];
