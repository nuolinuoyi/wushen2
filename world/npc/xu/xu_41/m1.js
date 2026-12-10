this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "九垠之心的砂窝一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "九垠之心",
    gender: 0,
    age: 11,
    score: 60,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4428,
    max_hp: 97416,
    prop: { gj: 1824, fy: 365, mz: 1003, ds: 1003 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
