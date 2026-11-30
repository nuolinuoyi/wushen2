this.inherits(NPC);
this.set({
    name: "老将",
    desc: "守在长御旧垒最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "长御旧垒·守",
    gender: 0,
    age: 45,
    score: 130,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 214,
    max_hp: 9111,
    prop: { gj: 62, fy: 12, mz: 34, ds: 34 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
this.set_objects(["eq/t3/cloth", 1, 1]);
this.drop_list = ["book/book#san_dian", "eq/t3/jian", "eq/t3/wrist", "money/gold"];
