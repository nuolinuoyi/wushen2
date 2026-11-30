this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "长御最后城里常见的东西。它一直在动，像被风推着。",
    title: "长御最后城",
    gender: 0,
    age: 10,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 15591,
    max_hp: 311823,
    prop: { gj: 6236, fy: 1247, mz: 3430, ds: 3430 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
