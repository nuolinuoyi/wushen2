this.inherits(NPC);
this.set({
    name: "楼主影",
    desc: "它比这里的东西都老，动一下，砂就落一层。它守在矾楼天台最深的地方，不喊，也不退。",
    title: "矾楼天台·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 729,
    max_hp: 29147,
    prop: { gj: 209, fy: 42, mz: 115, ds: 115 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#ta_ding_wu_feng", "book/book#mi_sha_ming", "eq/t5/jian", "eq/t5/wrist", "money/gold"];
