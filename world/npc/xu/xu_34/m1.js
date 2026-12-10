this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "砂眼的砂沟一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "砂眼",
    gender: 0,
    age: 11,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1716,
    max_hp: 37759,
    prop: { gj: 707, fy: 141, mz: 389, ds: 389 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
