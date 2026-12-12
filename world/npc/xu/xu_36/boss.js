this.inherits(NPC);
this.set({
    name: "无光者",
    desc: "它比这里的东西都老，动一下，砂就落一层。它守在灰塔无光层最深的地方，不喊，也不退。",
    title: "灰塔无光层·守",
    gender: 0,
    age: 70,
    score: 280,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3835,
    max_hp: 153419,
    prop: { gj: 1103, fy: 221, mz: 606, ds: 606 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#ta_li_jing", "book/book#mi_wu_sheng_xi", "eq/t8/jian", "eq/t8/wrist", "money/gold"];
