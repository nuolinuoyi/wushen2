this.inherits(NPC);
this.set({
    name: "灰袍",
    desc: "灰塔之巅的二层梯口一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "灰塔之巅",
    gender: 0,
    age: 12,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 7741,
    max_hp: 201278,
    prop: { gj: 3282, fy: 656, mz: 1805, ds: 1805 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
