this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "无声巷里常见的东西。它一直在动，像被风推着。",
    title: "无声巷",
    gender: 0,
    age: 10,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 86,
    max_hp: 1713,
    prop: { gj: 34, fy: 7, mz: 19, ds: 19 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
