this.inherits(NPC);
this.set({
    name: "砂啮",
    desc: "砂海的砂坡一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "砂海",
    gender: 0,
    age: 12,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 192,
    max_hp: 4990,
    prop: { gj: 81, fy: 16, mz: 45, ds: 45 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
