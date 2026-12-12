this.inherits(NPC);
this.set({
    name: "港督",
    desc: "它守着一样东西，那样东西早就不在了。它守在空渡旧港最深的地方，不喊，也不退。",
    title: "空渡旧港·守",
    gender: 0,
    age: 60,
    score: 220,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1070,
    max_hp: 42817,
    prop: { gj: 308, fy: 62, mz: 169, ds: 169 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_shou_bu_jin", "book/book#ma_si_zhi", "eq/t6/bian", "eq/t6/wrist", "money/gold"];
