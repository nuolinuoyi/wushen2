this.inherits(NPC);
this.set({
    name: "关下影",
    desc: "长御旧垒的马厩一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御旧垒",
    gender: 0,
    age: 11,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 98,
    max_hp: 2154,
    prop: { gj: 40, fy: 8, mz: 22, ds: 22 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
