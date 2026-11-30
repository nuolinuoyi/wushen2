this.inherits(NPC);
this.set({
    name: "砂王",
    desc: "守在砂海最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "砂海·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 444,
    max_hp: 18859,
    prop: { gj: 128, fy: 26, mz: 70, ds: 70 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
this.set_objects(["eq/t4/cloth", 1, 1]);
this.drop_list = ["book/book#duan_kou", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
