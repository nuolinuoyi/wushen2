this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "灰塔三层里常见的东西。它一直在动，像被风推着。",
    title: "灰塔三层",
    gender: 0,
    age: 10,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 158,
    max_hp: 3170,
    prop: { gj: 63, fy: 13, mz: 35, ds: 35 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
