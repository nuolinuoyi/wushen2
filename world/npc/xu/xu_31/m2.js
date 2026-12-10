this.inherits(NPC);
this.set({
    name: "都尉影",
    desc: "长御皇陵的马厩一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御皇陵",
    gender: 0,
    age: 12,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1163,
    max_hp: 30245,
    prop: { gj: 493, fy: 99, mz: 271, ds: 271 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
