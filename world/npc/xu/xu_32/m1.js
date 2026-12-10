this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁风场的桥墩一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "落雁风场",
    gender: 0,
    age: 11,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1374,
    max_hp: 30230,
    prop: { gj: 566, fy: 113, mz: 311, ds: 311 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
