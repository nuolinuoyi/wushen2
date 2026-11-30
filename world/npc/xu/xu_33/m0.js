this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "矾楼浮船里常见的东西。它一直在动，像被风推着。",
    title: "矾楼浮船",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2199,
    max_hp: 43982,
    prop: { gj: 880, fy: 176, mz: 484, ds: 484 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
