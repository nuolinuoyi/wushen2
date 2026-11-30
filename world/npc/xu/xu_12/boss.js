this.inherits(NPC);
this.set({
    name: "鸦母",
    desc: "守在铁鸦巢最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "铁鸦巢·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 192,
    max_hp: 8146,
    prop: { gj: 55, fy: 11, mz: 30, ds: 30 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.set_objects(["eq/t2/cloth", 1, 1]);
this.drop_list = ["book/book#juan_chen", "eq/t2/jian", "eq/t2/wrist", "money/gold"];
