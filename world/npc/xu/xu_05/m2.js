this.inherits(NPC);
this.set({
    name: "数钱的手",
    desc: "矾楼地窖的账房一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "矾楼地窖",
    gender: 0,
    age: 12,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 39,
    max_hp: 1006,
    prop: { gj: 16, fy: 3, mz: 9, ds: 9 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
