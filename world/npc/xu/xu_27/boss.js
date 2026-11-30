this.inherits(NPC);
this.set({
    name: "港督",
    desc: "守在空渡旧港最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "空渡旧港·守",
    gender: 0,
    age: 60,
    score: 220,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1607,
    max_hp: 68312,
    prop: { gj: 462, fy: 92, mz: 254, ds: 254 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
this.set_objects(["eq/t6/cloth", 1, 1]);
this.drop_list = ["book/book#fu_tian", "eq/t6/jian", "eq/t6/wrist", "money/gold"];
