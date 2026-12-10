this.inherits(NPC);
this.set({
    name: "座下影",
    desc: "无声王座的无灯处一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "无声王座",
    gender: 0,
    age: 10,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2996,
    max_hp: 53929,
    prop: { gj: 1198, fy: 240, mz: 659, ds: 659 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
