this.inherits(NPC);
this.set({
    name: "城相",
    desc: "守在砂下城最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "砂下城·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 162,
    max_hp: 6887,
    prop: { gj: 47, fy: 9, mz: 26, ds: 26 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.set_objects(["eq/t2/cloth", 1, 1]);
this.drop_list = ["book/book#rang_shou", "eq/t2/jian", "eq/t2/wrist", "money/gold"];
