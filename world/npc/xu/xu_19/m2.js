this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "空渡废寺里常见的东西。它一直在动，像被风推着。",
    title: "空渡废寺",
    gender: 0,
    age: 12,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 328,
    max_hp: 9185,
    prop: { gj: 139, fy: 28, mz: 76, ds: 76 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
