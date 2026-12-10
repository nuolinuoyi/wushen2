this.inherits(NPC);
this.set({
    name: "柜后手",
    desc: "矾楼天台的暗格一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "矾楼天台",
    gender: 0,
    age: 12,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 455,
    max_hp: 11841,
    prop: { gj: 193, fy: 39, mz: 106, ds: 106 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
