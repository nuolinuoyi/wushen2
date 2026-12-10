this.inherits(NPC);
this.set({
    name: "镜中人",
    desc: "无声巷的碑林一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "无声巷",
    gender: 0,
    age: 11,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 66,
    max_hp: 1456,
    prop: { gj: 27, fy: 5, mz: 15, ds: 15 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
