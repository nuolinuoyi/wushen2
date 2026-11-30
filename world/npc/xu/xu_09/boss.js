this.inherits(NPC);
this.set({
    name: "拾武人",
    desc: "守在空渡桥下最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "空渡桥下·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 123,
    max_hp: 5206,
    prop: { gj: 35, fy: 7, mz: 19, ds: 19 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.set_objects(["eq/t2/cloth", 1, 1]);
this.drop_list = ["book/book#sui_sha", "eq/t2/jian", "eq/t2/wrist", "money/gold"];
