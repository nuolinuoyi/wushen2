this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "无字墟里常见的东西。它一直在动，像被风推着。",
    title: "无字墟",
    gender: 0,
    age: 12,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 20625,
    max_hp: 577504,
    prop: { gj: 8745, fy: 1749, mz: 4810, ds: 4810 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
