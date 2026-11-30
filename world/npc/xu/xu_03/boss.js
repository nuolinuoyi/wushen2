this.inherits(NPC);
this.set({
    name: "桥鬼",
    desc: "守在断桥最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "断桥·守",
    gender: 0,
    age: 30,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 120,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 46,
    max_hp: 1944,
    prop: { gj: 13, fy: 3, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.set_objects(["eq/t0/cloth", 1, 1]);
this.drop_list = ["book/book#xue_sha", "eq/t0/jian", "eq/t0/wrist", "money/gold"];
