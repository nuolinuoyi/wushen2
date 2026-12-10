this.inherits(NPC);
this.set({
    name: "关下影",
    desc: "长御天关的哨棚一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御天关",
    gender: 0,
    age: 11,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2535,
    max_hp: 55760,
    prop: { gj: 1044, fy: 209, mz: 574, ds: 574 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
