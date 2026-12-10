this.inherits(NPC);
this.set({
    name: "守墓人",
    desc: "无字墟的镜子边一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "无字墟",
    gender: 0,
    age: 11,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 13540,
    max_hp: 297882,
    prop: { gj: 5579, fy: 1116, mz: 3068, ds: 3068 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
