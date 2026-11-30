this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "无字墟里常见的东西。它一直在动，像被风推着。",
    title: "无字墟",
    gender: 0,
    age: 10,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 20625,
    max_hp: 412503,
    prop: { gj: 8250, fy: 1650, mz: 4538, ds: 4538 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
