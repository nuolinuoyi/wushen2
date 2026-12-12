this.inherits(NPC);
this.set({
    name: "敲钟人",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在无声钟楼最深的地方，不喊，也不退。",
    title: "无声钟楼·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 525,
    max_hp: 21016,
    prop: { gj: 151, fy: 30, mz: 83, ds: 83 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#wa_jin", "book/book#mi_wu_sheng_yu", "eq/t5/anqi", "eq/t5/wrist", "money/gold"];
