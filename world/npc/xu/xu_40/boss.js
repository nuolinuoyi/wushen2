this.inherits(NPC);
this.set({
    name: "尽头",
    desc: "守在砂海尽头最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "砂海尽头·守",
    gender: 0,
    age: 75,
    score: 310,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 10189,
    max_hp: 433038,
    prop: { gj: 2929, fy: 586, mz: 1611, ds: 1611 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t9/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_bai", "eq/t9/jian", "eq/t9/wrist", "money/gold"];
