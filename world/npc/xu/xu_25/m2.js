this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "砂底墓里常见的东西。它一直在动，像被风推着。",
    title: "砂底墓",
    gender: 0,
    age: 12,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 718,
    max_hp: 20106,
    prop: { gj: 304, fy: 61, mz: 167, ds: 167 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
