this.inherits(NPC);
this.set({
    name: "送葬者",
    desc: "它比这里的东西都老，动一下，砂就落一层。它守在无声墓园最深的地方，不喊，也不退。",
    title: "无声墓园·守",
    gender: 0,
    age: 65,
    score: 250,
    family: FAMILIES.MONSTER,
    level: 3650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1576,
    max_hp: 63042,
    prop: { gj: 453, fy: 91, mz: 249, ds: 249 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#man_tian", "book/book#shui_mian_kai", "eq/t7/jian", "eq/t7/wrist", "money/gold"];
