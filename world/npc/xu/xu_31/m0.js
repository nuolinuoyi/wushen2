this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "长御皇陵里常见的东西。它一直在动，像被风推着。",
    title: "长御皇陵",
    gender: 0,
    age: 10,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1758,
    max_hp: 35161,
    prop: { gj: 703, fy: 141, mz: 387, ds: 387 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
