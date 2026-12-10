this.inherits(NPC);
this.set({
    name: "逃卒",
    desc: "长御营的烽台脚一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御营",
    gender: 0,
    age: 11,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 46,
    max_hp: 1010,
    prop: { gj: 19, fy: 4, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
