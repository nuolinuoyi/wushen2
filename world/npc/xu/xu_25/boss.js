this.inherits(NPC);
this.set({
    name: "墓主",
    desc: "守在砂底墓最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "砂底墓·守",
    gender: 0,
    age: 60,
    score: 220,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1149,
    max_hp: 48829,
    prop: { gj: 330, fy: 66, mz: 182, ds: 182 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
this.set_objects(["eq/t6/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_xi", "eq/t6/jian", "eq/t6/wrist", "money/gold"];
