this.inherits(NPC);
this.set({
    name: "风主",
    desc: "守在落雁风场最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "落雁风场·守",
    gender: 0,
    age: 65,
    score: 250,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3327,
    max_hp: 141400,
    prop: { gj: 957, fy: 191, mz: 526, ds: 526 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t7/cloth", 1, 1]);
this.drop_list = ["book/book#feng_jin", "eq/t7/jian", "eq/t7/wrist", "money/gold"];
