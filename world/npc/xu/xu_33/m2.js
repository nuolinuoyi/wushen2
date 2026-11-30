this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "矾楼浮船里常见的东西。它一直在动，像被风推着。",
    title: "矾楼浮船",
    gender: 0,
    age: 12,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2199,
    max_hp: 61575,
    prop: { gj: 932, fy: 186, mz: 513, ds: 513 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
