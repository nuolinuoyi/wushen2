this.inherits(NPC);
this.set({
    name: "无字客",
    desc: "无声王座的镜子边一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "无声王座",
    gender: 0,
    age: 11,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2996,
    max_hp: 65913,
    prop: { gj: 1234, fy: 247, mz: 679, ds: 679 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
