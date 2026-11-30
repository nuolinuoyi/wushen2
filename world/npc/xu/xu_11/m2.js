this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "砂下城里常见的东西。它一直在动，像被风推着。",
    title: "砂下城",
    gender: 0,
    age: 12,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 101,
    max_hp: 2836,
    prop: { gj: 43, fy: 9, mz: 24, ds: 24 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
