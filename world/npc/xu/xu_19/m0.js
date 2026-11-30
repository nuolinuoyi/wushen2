this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "空渡废寺里常见的东西。它一直在动，像被风推着。",
    title: "空渡废寺",
    gender: 0,
    age: 10,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 328,
    max_hp: 6561,
    prop: { gj: 131, fy: 26, mz: 72, ds: 72 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
