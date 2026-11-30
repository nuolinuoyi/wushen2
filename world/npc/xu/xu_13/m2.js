this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "长御旧垒里常见的东西。它一直在动，像被风推着。",
    title: "长御旧垒",
    gender: 0,
    age: 12,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 134,
    max_hp: 3752,
    prop: { gj: 57, fy: 11, mz: 31, ds: 31 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
