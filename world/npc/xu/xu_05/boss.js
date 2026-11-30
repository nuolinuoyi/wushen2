this.inherits(NPC);
this.set({
    name: "账房先生",
    desc: "守在矾楼地窖最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "矾楼地窖·守",
    gender: 0,
    age: 35,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 70,
    max_hp: 2975,
    prop: { gj: 20, fy: 4, mz: 11, ds: 11 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
this.set_objects(["eq/t1/cloth", 1, 1]);
this.drop_list = ["book/book#shi_sha", "eq/t1/jian", "eq/t1/wrist", "money/gold"];
