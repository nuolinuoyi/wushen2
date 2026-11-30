this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "砂眼里常见的东西。它一直在动，像被风推着。",
    title: "砂眼",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2601,
    max_hp: 52022,
    prop: { gj: 1040, fy: 208, mz: 572, ds: 572 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
