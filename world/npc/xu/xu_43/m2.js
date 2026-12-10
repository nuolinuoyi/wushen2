this.inherits(NPC);
this.set({
    name: "马夫",
    desc: "长御最后城的兵器堆一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御最后城",
    gender: 0,
    age: 12,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 10238,
    max_hp: 266182,
    prop: { gj: 4341, fy: 868, mz: 2387, ds: 2387 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
