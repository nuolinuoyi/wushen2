this.inherits(NPC);
this.set({
    name: "梯守",
    desc: "它走路没有声音，停下也没有。它守在空渡天梯最深的地方，不喊，也不退。",
    title: "空渡天梯·守",
    gender: 0,
    age: 70,
    score: 280,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3245,
    max_hp: 129807,
    prop: { gj: 933, fy: 187, mz: 513, ds: 513 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#shi_luo", "book/book#jian_yu", "eq/t8/jian", "eq/t8/wrist", "money/gold"];
