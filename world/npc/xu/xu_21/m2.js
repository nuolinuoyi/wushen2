this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御烽台的垒墙一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "长御烽台",
    gender: 0,
    age: 12,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 279,
    max_hp: 7259,
    prop: { gj: 118, fy: 24, mz: 65, ds: 65 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
