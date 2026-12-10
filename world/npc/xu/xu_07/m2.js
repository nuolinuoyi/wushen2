this.inherits(NPC);
this.set({
    name: "都尉影",
    desc: "长御营的旗杆下一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御营",
    gender: 0,
    age: 12,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 46,
    max_hp: 1193,
    prop: { gj: 19, fy: 4, mz: 11, ds: 11 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
