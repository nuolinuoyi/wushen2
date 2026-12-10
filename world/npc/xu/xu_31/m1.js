this.inherits(NPC);
this.set({
    name: "逃卒",
    desc: "长御皇陵的哨棚一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御皇陵",
    gender: 0,
    age: 11,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1163,
    max_hp: 25592,
    prop: { gj: 479, fy: 96, mz: 264, ds: 264 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
