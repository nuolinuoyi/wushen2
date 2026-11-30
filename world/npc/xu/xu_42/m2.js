this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "灰塔之巅里常见的东西。它一直在动，像被风推着。",
    title: "灰塔之巅",
    gender: 0,
    age: 12,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 11786,
    max_hp: 330002,
    prop: { gj: 4997, fy: 999, mz: 2748, ds: 2748 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
