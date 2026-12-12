this.inherits(NPC);
this.set({
    name: "崖主",
    desc: "它走路没有声音，停下也没有。它守在落雁断崖最深的地方，不喊，也不退。",
    title: "落雁断崖·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 619,
    max_hp: 24741,
    prop: { gj: 178, fy: 36, mz: 98, ds: 98 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#zhen_bu_luan", "book/book#feng_jin", "eq/t5/jian", "eq/t5/wrist", "money/gold"];
