this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "断桥里常见的东西。它一直在动，像被风推着。",
    title: "断桥",
    gender: 0,
    age: 12,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 120,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 29,
    max_hp: 801,
    prop: { gj: 12, fy: 2, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
this.drop_list = ["res/bone", "money/gold"];
