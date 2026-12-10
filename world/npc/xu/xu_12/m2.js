this.inherits(NPC);
this.set({
    name: "座下影",
    desc: "铁鸦巢的王座前一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "铁鸦巢",
    gender: 0,
    age: 12,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 89,
    max_hp: 2303,
    prop: { gj: 38, fy: 8, mz: 21, ds: 21 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
