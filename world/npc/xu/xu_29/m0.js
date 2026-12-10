this.inherits(NPC);
this.set({
    name: "墙后手",
    desc: "沉城的旧檐一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "沉城",
    gender: 0,
    age: 10,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 834,
    max_hp: 15018,
    prop: { gj: 334, fy: 67, mz: 184, ds: 184 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
