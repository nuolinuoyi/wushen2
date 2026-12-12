this.inherits(NPC);
this.set({
    name: "账房先生",
    desc: "它走路没有声音，停下也没有。它守在矾楼地窖最深的地方，不喊，也不退。",
    title: "矾楼地窖·守",
    gender: 0,
    age: 35,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 62,
    max_hp: 2477,
    prop: { gj: 18, fy: 4, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#tie_ya", "book/book#ping_xi_jian", "eq/t1/jian", "eq/t1/wrist", "money/gold"];
