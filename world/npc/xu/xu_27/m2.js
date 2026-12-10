this.inherits(NPC);
this.set({
    name: "断绳手",
    desc: "空渡旧港的马厩一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "空渡旧港",
    gender: 0,
    age: 12,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 669,
    max_hp: 17394,
    prop: { gj: 284, fy: 57, mz: 156, ds: 156 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
