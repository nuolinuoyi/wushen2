this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "灰塔三层里常见的东西。它一直在动，像被风推着。",
    title: "灰塔三层",
    gender: 0,
    age: 12,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 158,
    max_hp: 4437,
    prop: { gj: 67, fy: 13, mz: 37, ds: 37 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
