this.inherits(NPC);
this.set({
    name: "影",
    desc: "无声墓园的墓道一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "无声墓园",
    gender: 0,
    age: 12,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 985,
    max_hp: 25611,
    prop: { gj: 418, fy: 84, mz: 230, ds: 230 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
