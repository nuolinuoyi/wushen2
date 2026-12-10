this.inherits(NPC);
this.set({
    name: "闭目僧",
    desc: "灰塔三层的三层台一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "灰塔三层",
    gender: 0,
    age: 11,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 114,
    max_hp: 2507,
    prop: { gj: 47, fy: 9, mz: 26, ds: 26 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
