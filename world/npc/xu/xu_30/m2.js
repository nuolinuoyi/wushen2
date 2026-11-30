this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "无声墓园里常见的东西。它一直在动，像被风推着。",
    title: "无声墓园",
    gender: 0,
    age: 12,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1486,
    max_hp: 41617,
    prop: { gj: 630, fy: 126, mz: 347, ds: 347 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
