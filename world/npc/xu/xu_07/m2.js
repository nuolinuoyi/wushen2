this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "长御营里常见的东西。它一直在动，像被风推着。",
    title: "长御营",
    gender: 0,
    age: 12,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 55,
    max_hp: 1532,
    prop: { gj: 23, fy: 5, mz: 13, ds: 13 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
