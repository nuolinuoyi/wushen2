this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁马场的风口一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "落雁马场",
    gender: 0,
    age: 12,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 133,
    max_hp: 3457,
    prop: { gj: 56, fy: 11, mz: 31, ds: 31 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
