this.inherits(NPC);
this.set({
    name: "马贼头",
    desc: "守在落雁渡最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "落雁渡·守",
    gender: 0,
    age: 35,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 104,
    max_hp: 4402,
    prop: { gj: 30, fy: 6, mz: 16, ds: 16 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
this.set_objects(["eq/t1/cloth", 1, 1]);
this.drop_list = ["book/book#cai_sha", "eq/t1/jian", "eq/t1/wrist", "money/gold"];
