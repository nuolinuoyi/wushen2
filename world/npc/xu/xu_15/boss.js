this.inherits(NPC);
this.set({
    name: "驯马人",
    desc: "守在落雁马场最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "落雁马场·守",
    gender: 0,
    age: 45,
    score: 130,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 300,
    max_hp: 12746,
    prop: { gj: 86, fy: 17, mz: 47, ds: 47 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
this.set_objects(["eq/t3/cloth", 1, 1]);
this.drop_list = ["book/book#yi_dao_hen", "eq/t3/jian", "eq/t3/wrist", "money/gold"];
