this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "沉城里常见的东西。它一直在动，像被风推着。",
    title: "沉城",
    gender: 0,
    age: 12,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1257,
    max_hp: 35186,
    prop: { gj: 533, fy: 107, mz: 293, ds: 293 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
