this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "无声巷里常见的东西。它一直在动，像被风推着。",
    title: "无声巷",
    gender: 0,
    age: 12,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 86,
    max_hp: 2398,
    prop: { gj: 36, fy: 7, mz: 20, ds: 20 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
