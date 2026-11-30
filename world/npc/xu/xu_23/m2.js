this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "落雁断崖里常见的东西。它一直在动，像被风推着。",
    title: "落雁断崖",
    gender: 0,
    age: 12,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 574,
    max_hp: 16074,
    prop: { gj: 243, fy: 49, mz: 134, ds: 134 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
