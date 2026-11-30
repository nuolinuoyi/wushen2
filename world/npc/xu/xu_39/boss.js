this.inherits(NPC);
this.set({
    name: "绝壁主",
    desc: "守在落雁绝壁最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "落雁绝壁·守",
    gender: 0,
    age: 75,
    score: 310,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 8614,
    max_hp: 366112,
    prop: { gj: 2477, fy: 495, mz: 1362, ds: 1362 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t9/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_hen", "eq/t9/jian", "eq/t9/wrist", "money/gold"];
