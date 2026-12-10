this.inherits(NPC);
this.set({
    name: "落水客",
    desc: "空渡废寺的浅滩一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "空渡废寺",
    gender: 0,
    age: 11,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 225,
    max_hp: 4954,
    prop: { gj: 93, fy: 19, mz: 51, ds: 51 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
