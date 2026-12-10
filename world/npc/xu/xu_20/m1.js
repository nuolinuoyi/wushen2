this.inherits(NPC);
this.set({
    name: "井下客",
    desc: "灰塔深井的三层台一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "灰塔深井",
    gender: 0,
    age: 11,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 265,
    max_hp: 5820,
    prop: { gj: 109, fy: 22, mz: 60, ds: 60 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
