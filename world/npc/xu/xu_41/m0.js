this.inherits(NPC);
this.set({
    name: "砂蛭",
    desc: "九垠之心的砂脊一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "九垠之心",
    gender: 0,
    age: 10,
    score: 60,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4428,
    max_hp: 79704,
    prop: { gj: 1771, fy: 354, mz: 974, ds: 974 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
