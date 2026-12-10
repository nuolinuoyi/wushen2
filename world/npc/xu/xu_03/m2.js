this.inherits(NPC);
this.set({
    name: "墙后手",
    desc: "断桥的仓底一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "断桥",
    gender: 0,
    age: 12,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 120,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 29,
    max_hp: 748,
    prop: { gj: 12, fy: 2, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
this.drop_list = ["res/bone", "money/gold"];
