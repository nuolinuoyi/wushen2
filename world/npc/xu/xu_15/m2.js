this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "落雁马场里常见的东西。它一直在动，像被风推着。",
    title: "落雁马场",
    gender: 0,
    age: 12,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 187,
    max_hp: 5248,
    prop: { gj: 79, fy: 16, mz: 44, ds: 44 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
