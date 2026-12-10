this.inherits(NPC);
this.set({
    name: "无字客",
    desc: "无声钟楼的钟室一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "无声钟楼",
    gender: 0,
    age: 11,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 328,
    max_hp: 7224,
    prop: { gj: 135, fy: 27, mz: 74, ds: 74 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
