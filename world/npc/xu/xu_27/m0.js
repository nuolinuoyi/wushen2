this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "空渡旧港里常见的东西。它一直在动，像被风推着。",
    title: "空渡旧港",
    gender: 0,
    age: 10,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1005,
    max_hp: 20092,
    prop: { gj: 402, fy: 80, mz: 221, ds: 221 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
