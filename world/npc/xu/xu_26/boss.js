this.inherits(NPC);
this.set({
    name: "裂隙兽",
    desc: "它的手一直攥着，没松开过。它守在九垠裂隙最深的地方，不喊，也不退。",
    title: "九垠裂隙·守",
    gender: 0,
    age: 60,
    score: 220,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 907,
    max_hp: 36299,
    prop: { gj: 261, fy: 52, mz: 143, ds: 143 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#lou_kong", "book/book#ta_ding_wu_feng", "eq/t6/jian", "eq/t6/wrist", "money/gold"];
