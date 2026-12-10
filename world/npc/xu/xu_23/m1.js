this.inherits(NPC);
this.set({
    name: "渡口鬼",
    desc: "落雁断崖的浅滩一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "落雁断崖",
    gender: 0,
    age: 11,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 387,
    max_hp: 8505,
    prop: { gj: 159, fy: 32, mz: 88, ds: 88 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
