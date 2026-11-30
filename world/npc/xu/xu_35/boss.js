this.inherits(NPC);
this.set({
    name: "梯守",
    desc: "守在空渡天梯最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "空渡天梯·守",
    gender: 0,
    age: 70,
    score: 280,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4923,
    max_hp: 209207,
    prop: { gj: 1415, fy: 283, mz: 778, ds: 778 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t8/cloth", 1, 1]);
this.drop_list = ["book/book#shan_zhi", "eq/t8/jian", "eq/t8/wrist", "money/gold"];
