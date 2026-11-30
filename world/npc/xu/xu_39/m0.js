this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "落雁绝壁里常见的东西。它一直在动，像被风推着。",
    title: "落雁绝壁",
    gender: 0,
    age: 10,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 5384,
    max_hp: 107680,
    prop: { gj: 2154, fy: 431, mz: 1184, ds: 1184 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
