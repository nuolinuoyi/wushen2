this.inherits(NPC);
this.set({
    name: "井主",
    desc: "守在灰塔深井最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "灰塔深井·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 621,
    max_hp: 26384,
    prop: { gj: 178, fy: 36, mz: 98, ds: 98 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
this.set_objects(["eq/t4/cloth", 1, 1]);
this.drop_list = ["book/book#lie_gu", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
