this.inherits(NPC);
this.set({
    name: "关主",
    desc: "它不看你，看的是你身后。它守在长御天关最深的地方，不喊，也不退。",
    title: "长御天关·守",
    gender: 0,
    age: 75,
    score: 310,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4055,
    max_hp: 162212,
    prop: { gj: 1166, fy: 233, mz: 641, ds: 641 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#mi_chuan_zhang", "book/book#guan_qian_qiang", "eq/t9/qiang", "eq/t9/wrist", "money/gold"];
