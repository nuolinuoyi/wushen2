this.inherits(NPC);
this.set({
    name: "无面人",
    desc: "无声镜厅的钟室一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "无声镜厅",
    gender: 0,
    age: 11,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 155,
    max_hp: 3420,
    prop: { gj: 64, fy: 13, mz: 35, ds: 35 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
