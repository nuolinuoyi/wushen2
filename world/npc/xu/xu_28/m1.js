this.inherits(NPC);
this.set({
    name: "井下客",
    desc: "灰塔塔顶的二层梯口一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "灰塔塔顶",
    gender: 0,
    age: 11,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 789,
    max_hp: 17369,
    prop: { gj: 325, fy: 65, mz: 179, ds: 179 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
