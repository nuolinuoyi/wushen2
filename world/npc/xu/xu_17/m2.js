this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "矾楼金库里常见的东西。它一直在动，像被风推着。",
    title: "矾楼金库",
    gender: 0,
    age: 12,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 234,
    max_hp: 6565,
    prop: { gj: 99, fy: 20, mz: 55, ds: 55 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
