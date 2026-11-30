this.inherits(NPC);
this.set({
    name: "无光者",
    desc: "守在灰塔无光层最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "灰塔无光层·守",
    gender: 0,
    age: 70,
    score: 280,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 5822,
    max_hp: 247450,
    prop: { gj: 1674, fy: 335, mz: 921, ds: 921 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t8/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_xi", "eq/t8/jian", "eq/t8/wrist", "money/gold"];
