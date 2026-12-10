this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "砂海尽头的浅坑一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "砂海尽头",
    gender: 0,
    age: 12,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4188,
    max_hp: 108876,
    prop: { gj: 1776, fy: 355, mz: 977, ds: 977 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
