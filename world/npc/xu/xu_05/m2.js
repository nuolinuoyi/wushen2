this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "矾楼地窖里常见的东西。它一直在动，像被风推着。",
    title: "矾楼地窖",
    gender: 0,
    age: 12,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 44,
    max_hp: 1225,
    prop: { gj: 19, fy: 4, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
