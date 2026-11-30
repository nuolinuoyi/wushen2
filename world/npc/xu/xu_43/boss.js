this.inherits(NPC);
this.set({
    name: "末帝影",
    desc: "守在长御最后城最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "长御最后城·守",
    gender: 0,
    age: 85,
    score: 370,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 24946,
    max_hp: 1060197,
    prop: { gj: 7172, fy: 1434, mz: 3945, ds: 3945 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t11/cloth", 1, 1]);
this.drop_list = ["book/book#ding_xing", "eq/t11/jian", "eq/t11/wrist", "money/gold"];
