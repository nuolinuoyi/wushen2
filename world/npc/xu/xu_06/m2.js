this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "灰塔一层里常见的东西。它一直在动，像被风推着。",
    title: "灰塔一层",
    gender: 0,
    age: 12,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 49,
    max_hp: 1370,
    prop: { gj: 21, fy: 4, mz: 11, ds: 11 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
