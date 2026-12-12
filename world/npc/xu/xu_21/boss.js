this.inherits(NPC);
this.set({
    name: "烽帅",
    desc: "它守着一样东西，那样东西早就不在了。它守在长御烽台最深的地方，不喊，也不退。",
    title: "长御烽台·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 447,
    max_hp: 17867,
    prop: { gj: 128, fy: 26, mz: 71, ds: 71 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
// 不给怪穿衣服：一穿就把防御抬到玩家打不动，数值预算里的 fy 就废了
this.drop_list = ["book/book#shui_mian_ping", "book/book#jing_kong", "eq/t5/qiang", "eq/t5/wrist", "money/gold"];
