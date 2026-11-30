this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "灰塔深井里常见的东西。它一直在动，像被风推着。",
    title: "灰塔深井",
    gender: 0,
    age: 12,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 388,
    max_hp: 10864,
    prop: { gj: 165, fy: 33, mz: 90, ds: 90 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
