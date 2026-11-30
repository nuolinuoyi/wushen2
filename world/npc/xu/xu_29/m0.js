this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "沉城里常见的东西。它一直在动，像被风推着。",
    title: "沉城",
    gender: 0,
    age: 10,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1257,
    max_hp: 25133,
    prop: { gj: 503, fy: 101, mz: 276, ds: 276 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
