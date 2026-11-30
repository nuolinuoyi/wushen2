this.inherits(NPC);
this.set({
    name: "眼兽",
    desc: "守在砂眼最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "砂眼·守",
    gender: 0,
    age: 70,
    score: 280,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4162,
    max_hp: 176874,
    prop: { gj: 1197, fy: 239, mz: 658, ds: 658 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t8/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_kong", "eq/t8/jian", "eq/t8/wrist", "money/gold"];
