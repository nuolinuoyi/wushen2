this.inherits(NPC);
this.set({
    name: "伙计",
    desc: "矾楼浮船的夹层一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "矾楼浮船",
    gender: 0,
    age: 12,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1453,
    max_hp: 37768,
    prop: { gj: 616, fy: 123, mz: 339, ds: 339 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
