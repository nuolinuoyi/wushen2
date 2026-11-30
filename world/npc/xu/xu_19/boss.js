this.inherits(NPC);
this.set({
    name: "无面僧",
    desc: "守在空渡废寺最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "空渡废寺·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 525,
    max_hp: 22306,
    prop: { gj: 151, fy: 30, mz: 83, ds: 83 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
this.set_objects(["eq/t4/cloth", 1, 1]);
this.drop_list = ["book/book#duan_xi", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
