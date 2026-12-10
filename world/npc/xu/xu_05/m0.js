this.inherits(NPC);
this.set({
    name: "暗格里的人",
    desc: "矾楼地窖的梯口一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "矾楼地窖",
    gender: 0,
    age: 10,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 39,
    max_hp: 697,
    prop: { gj: 15, fy: 3, mz: 9, ds: 9 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
