this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "长御烽台里常见的东西。它一直在动，像被风推着。",
    title: "长御烽台",
    gender: 0,
    age: 12,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 410,
    max_hp: 11489,
    prop: { gj: 174, fy: 35, mz: 96, ds: 96 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
