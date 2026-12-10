this.inherits(NPC);
this.set({
    name: "断绳手",
    desc: "空渡废寺的断崖边一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "空渡废寺",
    gender: 0,
    age: 12,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 225,
    max_hp: 5855,
    prop: { gj: 95, fy: 19, mz: 53, ds: 53 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
