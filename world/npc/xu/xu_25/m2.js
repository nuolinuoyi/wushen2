this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "砂底墓的浅坑一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "砂底墓",
    gender: 0,
    age: 12,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 481,
    max_hp: 12507,
    prop: { gj: 204, fy: 41, mz: 112, ds: 112 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
