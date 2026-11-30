this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "枯井巷里常见的东西。它一直在动，像被风推着。",
    title: "枯井巷",
    gender: 0,
    age: 12,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 50,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 26,
    max_hp: 740,
    prop: { gj: 11, fy: 2, mz: 6, ds: 6 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
this.drop_list = ["res/bone", "money/gold"];
