this.inherits(NPC);
this.set({
    name: "鸦母",
    desc: "它比这里的东西都老，动一下，砂就落一层。它守在铁鸦巢最深的地方，不喊，也不退。",
    title: "铁鸦巢·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 142,
    max_hp: 5670,
    prop: { gj: 41, fy: 8, mz: 22, ds: 22 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#rao_jing", "book/book#mi_shou_bu_jin", "eq/t2/bian", "eq/t2/wrist", "money/gold"];
