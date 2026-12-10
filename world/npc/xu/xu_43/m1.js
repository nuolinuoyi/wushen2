this.inherits(NPC);
this.set({
    name: "守烽人",
    desc: "长御最后城的哨棚一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御最后城",
    gender: 0,
    age: 11,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 10238,
    max_hp: 225231,
    prop: { gj: 4218, fy: 844, mz: 2320, ds: 2320 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
