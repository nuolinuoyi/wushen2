this.inherits(NPC);
this.set({
    name: "苦修者",
    desc: "它比这里的东西都老，动一下，砂就落一层。它守在灰塔一层最深的地方，不喊，也不退。",
    title: "灰塔一层·守",
    gender: 0,
    age: 35,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 67,
    max_hp: 2694,
    prop: { gj: 19, fy: 4, mz: 11, ds: 11 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#chang_hao", "book/book#mi_duan_er_bu_san", "eq/t1/jian", "eq/t1/wrist", "money/gold"];
