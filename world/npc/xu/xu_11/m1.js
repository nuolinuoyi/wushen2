this.inherits(NPC);
this.set({
    name: "砂啮",
    desc: "砂下城的浅坑一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "砂下城",
    gender: 0,
    age: 11,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 76,
    max_hp: 1682,
    prop: { gj: 31, fy: 6, mz: 17, ds: 17 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
