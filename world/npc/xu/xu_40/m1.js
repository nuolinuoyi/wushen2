this.inherits(NPC);
this.set({
    name: "砂蛭",
    desc: "砂海尽头的砂窝一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "砂海尽头",
    gender: 0,
    age: 11,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4188,
    max_hp: 92126,
    prop: { gj: 1725, fy: 345, mz: 949, ds: 949 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
