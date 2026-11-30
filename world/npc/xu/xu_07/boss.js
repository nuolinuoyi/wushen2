this.inherits(NPC);
this.set({
    name: "都尉",
    desc: "守在长御营最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "长御营·守",
    gender: 0,
    age: 35,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 88,
    max_hp: 3721,
    prop: { gj: 25, fy: 5, mz: 14, ds: 14 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
this.set_objects(["eq/t1/cloth", 1, 1]);
this.drop_list = ["book/book#jiu_zhuang", "eq/t1/jian", "eq/t1/wrist", "money/gold"];
