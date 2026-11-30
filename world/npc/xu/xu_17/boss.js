this.inherits(NPC);
this.set({
    name: "大掌柜",
    desc: "守在矾楼金库最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "矾楼金库·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 375,
    max_hp: 15944,
    prop: { gj: 108, fy: 22, mz: 59, ds: 59 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
this.set_objects(["eq/t4/cloth", 1, 1]);
this.drop_list = ["book/book#duan_ying", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
