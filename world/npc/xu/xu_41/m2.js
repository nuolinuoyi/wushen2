this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "九垠之心里常见的东西。它一直在动，像被风推着。",
    title: "九垠之心",
    gender: 0,
    age: 12,
    score: 60,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 6735,
    max_hp: 188573,
    prop: { gj: 2856, fy: 571, mz: 1571, ds: 1571 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
