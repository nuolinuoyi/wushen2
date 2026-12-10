this.inherits(NPC);
this.set({
    name: "苦修者",
    desc: "灰塔一层的高台一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "灰塔一层",
    gender: 0,
    age: 12,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 42,
    max_hp: 1095,
    prop: { gj: 18, fy: 4, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
