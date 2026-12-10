this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁渡的风口一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "落雁渡",
    gender: 0,
    age: 11,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 52,
    max_hp: 1154,
    prop: { gj: 22, fy: 4, mz: 12, ds: 12 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
