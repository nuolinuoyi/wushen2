this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御旧垒的烽台脚一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御旧垒",
    gender: 0,
    age: 12,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 98,
    max_hp: 2545,
    prop: { gj: 42, fy: 8, mz: 23, ds: 23 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
