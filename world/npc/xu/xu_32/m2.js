this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "落雁风场里常见的东西。它一直在动，像被风推着。",
    title: "落雁风场",
    gender: 0,
    age: 12,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2079,
    max_hp: 58224,
    prop: { gj: 882, fy: 176, mz: 485, ds: 485 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
