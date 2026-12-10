this.inherits(NPC);
this.set({
    name: "末帝影",
    desc: "它不看你，看的是你身后。它守在长御最后城最深的地方，不喊，也不退。",
    title: "长御最后城·守",
    gender: 0,
    age: 85,
    score: 370,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 16380,
    max_hp: 655218,
    prop: { gj: 4709, fy: 942, mz: 2590, ds: 2590 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t11/cloth", 1, 1]);
this.drop_list = ["book/book#ding_xing", "eq/t11/jian", "eq/t11/wrist", "money/gold"];
