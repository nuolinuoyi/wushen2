this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁绝壁的浅滩一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "落雁绝壁",
    gender: 0,
    age: 12,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3542,
    max_hp: 92090,
    prop: { gj: 1502, fy: 300, mz: 826, ds: 826 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
