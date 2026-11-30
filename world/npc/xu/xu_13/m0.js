this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "长御旧垒里常见的东西。它一直在动，像被风推着。",
    title: "长御旧垒",
    gender: 0,
    age: 10,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 134,
    max_hp: 2680,
    prop: { gj: 54, fy: 11, mz: 29, ds: 29 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
