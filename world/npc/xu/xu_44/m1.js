this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "无字墟里常见的东西。它不主动，但你走近就动了。",
    title: "无字墟",
    gender: 0,
    age: 11,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 20625,
    max_hp: 495003,
    prop: { gj: 8498, fy: 1700, mz: 4674, ds: 4674 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
