this.inherits(NPC);
this.set({
    name: "搬货人",
    desc: "沉城的断墙一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "沉城",
    gender: 0,
    age: 11,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 834,
    max_hp: 18356,
    prop: { gj: 344, fy: 69, mz: 189, ds: 189 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
