this.inherits(NPC);
this.set({
    name: "心兽",
    desc: "它走路没有声音，停下也没有。它守在九垠之心最深的地方，不喊，也不退。",
    title: "九垠之心·守",
    gender: 0,
    age: 80,
    score: 340,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 7085,
    max_hp: 283391,
    prop: { gj: 2037, fy: 407, mz: 1120, ds: 1120 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_duan_er_bu_san", "book/book#ta_li_jing", "eq/t10/jian", "eq/t10/wrist", "money/gold"];
