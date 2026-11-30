this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "砂眼里常见的东西。它一直在动，像被风推着。",
    title: "砂眼",
    gender: 0,
    age: 12,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2601,
    max_hp: 72831,
    prop: { gj: 1103, fy: 221, mz: 607, ds: 607 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
