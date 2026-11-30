this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "长御最后城里常见的东西。它一直在动，像被风推着。",
    title: "长御最后城",
    gender: 0,
    age: 12,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 15591,
    max_hp: 436552,
    prop: { gj: 6611, fy: 1322, mz: 3636, ds: 3636 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
