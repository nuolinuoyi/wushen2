this.inherits(NPC);
this.set({
    name: "守陵将",
    desc: "守在长御皇陵最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "长御皇陵·守",
    gender: 0,
    age: 65,
    score: 250,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2813,
    max_hp: 119547,
    prop: { gj: 809, fy: 162, mz: 445, ds: 445 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t7/cloth", 1, 1]);
this.drop_list = ["book/book#ding_xing", "eq/t7/jian", "eq/t7/wrist", "money/gold"];
