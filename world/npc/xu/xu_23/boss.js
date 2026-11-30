this.inherits(NPC);
this.set({
    name: "崖主",
    desc: "守在落雁断崖最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "落雁断崖·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 918,
    max_hp: 39036,
    prop: { gj: 264, fy: 53, mz: 145, ds: 145 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
this.set_objects(["eq/t5/cloth", 1, 1]);
this.drop_list = ["book/book#feng_jin", "eq/t5/jian", "eq/t5/wrist", "money/gold"];
