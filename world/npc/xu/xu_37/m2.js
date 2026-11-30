this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "长御天关里常见的东西。它一直在动，像被风推着。",
    title: "长御天关",
    gender: 0,
    age: 12,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3848,
    max_hp: 107756,
    prop: { gj: 1632, fy: 326, mz: 897, ds: 897 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
