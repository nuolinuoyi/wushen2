this.inherits(NPC);
this.set({
    name: "城骸",
    desc: "守在沉城最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "沉城·守",
    gender: 0,
    age: 65,
    score: 250,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2011,
    max_hp: 85451,
    prop: { gj: 578, fy: 116, mz: 318, ds: 318 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t7/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_hen", "eq/t7/jian", "eq/t7/wrist", "money/gold"];
