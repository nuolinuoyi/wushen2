this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "砂海尽头里常见的东西。它一直在动，像被风推着。",
    title: "砂海尽头",
    gender: 0,
    age: 10,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 6368,
    max_hp: 127364,
    prop: { gj: 2547, fy: 509, mz: 1401, ds: 1401 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
