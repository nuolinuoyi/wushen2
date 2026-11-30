this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "长御烽台里常见的东西。它一直在动，像被风推着。",
    title: "长御烽台",
    gender: 0,
    age: 10,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 410,
    max_hp: 8207,
    prop: { gj: 164, fy: 33, mz: 90, ds: 90 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
