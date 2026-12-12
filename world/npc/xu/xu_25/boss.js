this.inherits(NPC);
this.set({
    name: "墓主",
    desc: "它不看你，看的是你身后。它守在砂底墓最深的地方，不喊，也不退。",
    title: "砂底墓·守",
    gender: 0,
    age: 60,
    score: 220,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 770,
    max_hp: 30788,
    prop: { gj: 221, fy: 44, mz: 122, ds: 122 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#ta_li_jing", "book/book#mi_wu_sheng_xi", "eq/t6/jian", "eq/t6/wrist", "money/gold"];
