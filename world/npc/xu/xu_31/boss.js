this.inherits(NPC);
this.set({
    name: "守陵将",
    desc: "它不看你，看的是你身后。它守在长御皇陵最深的地方，不喊，也不退。",
    title: "长御皇陵·守",
    gender: 0,
    age: 65,
    score: 250,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1861,
    max_hp: 74450,
    prop: { gj: 535, fy: 107, mz: 294, ds: 294 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t7/cloth", 1, 1]);
this.drop_list = ["book/book#ding_xing", "eq/t7/jian", "eq/t7/wrist", "money/gold"];
