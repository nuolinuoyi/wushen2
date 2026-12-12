this.inherits(NPC);
this.set({
    name: "无面僧",
    desc: "它不看你，看的是你身后。它守在空渡废寺最深的地方，不喊，也不退。",
    title: "空渡废寺·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 360,
    max_hp: 14412,
    prop: { gj: 104, fy: 21, mz: 57, ds: 57 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_duan_er_bu_san", "book/book#po_bing", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
