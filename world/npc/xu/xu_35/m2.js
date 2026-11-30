this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "空渡天梯里常见的东西。它一直在动，像被风推着。",
    title: "空渡天梯",
    gender: 0,
    age: 12,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3077,
    max_hp: 86144,
    prop: { gj: 1304, fy: 261, mz: 717, ds: 717 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
