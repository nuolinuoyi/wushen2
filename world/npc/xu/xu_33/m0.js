this.inherits(NPC);
this.set({
    name: "守库人",
    desc: "矾楼浮船的前厅一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "矾楼浮船",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1453,
    max_hp: 26147,
    prop: { gj: 581, fy: 116, mz: 320, ds: 320 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
