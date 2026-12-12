this.inherits(NPC);
this.set({
    name: "大掌柜",
    desc: "它走路没有声音，停下也没有。它守在矾楼金库最深的地方，不喊，也不退。",
    title: "矾楼金库·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 262,
    max_hp: 10484,
    prop: { gj: 75, fy: 15, mz: 41, ds: 41 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#wu_zi_jian", "book/book#mi_yi_xian", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
