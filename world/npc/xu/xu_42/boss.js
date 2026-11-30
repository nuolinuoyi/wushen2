this.inherits(NPC);
this.set({
    name: "塔魂",
    desc: "守在灰塔之巅最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "灰塔之巅·守",
    gender: 0,
    age: 85,
    score: 370,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 18857,
    max_hp: 801433,
    prop: { gj: 5421, fy: 1084, mz: 2982, ds: 2982 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t11/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_kong", "eq/t11/jian", "eq/t11/wrist", "money/gold"];
