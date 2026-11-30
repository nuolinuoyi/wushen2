this.inherits(NPC);
this.set({
    name: "苦修者",
    desc: "守在灰塔一层最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "灰塔一层·守",
    gender: 0,
    age: 35,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 78,
    max_hp: 3327,
    prop: { gj: 23, fy: 5, mz: 12, ds: 12 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
this.set_objects(["eq/t1/cloth", 1, 1]);
this.drop_list = ["book/book#tu_na", "eq/t1/jian", "eq/t1/wrist", "money/gold"];
