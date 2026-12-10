this.inherits(NPC);
this.set({
    name: "送葬者",
    desc: "无字墟的无灯处一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "无字墟",
    gender: 0,
    age: 10,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 13540,
    max_hp: 243721,
    prop: { gj: 5416, fy: 1083, mz: 2979, ds: 2979 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
