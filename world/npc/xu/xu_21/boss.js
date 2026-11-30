this.inherits(NPC);
this.set({
    name: "烽帅",
    desc: "守在长御烽台最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "长御烽台·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 657,
    max_hp: 27902,
    prop: { gj: 189, fy: 38, mz: 104, ds: 104 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
this.set_objects(["eq/t5/cloth", 1, 1]);
this.drop_list = ["book/book#ding_xing", "eq/t5/jian", "eq/t5/wrist", "money/gold"];
