this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "砂底墓的砂沟一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "砂底墓",
    gender: 0,
    age: 11,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 481,
    max_hp: 10583,
    prop: { gj: 198, fy: 40, mz: 109, ds: 109 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
