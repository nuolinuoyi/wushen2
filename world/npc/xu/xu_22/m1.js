this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "无声钟楼里常见的东西。它不主动，但你走近就动了。",
    title: "无声钟楼",
    gender: 0,
    age: 11,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 485,
    max_hp: 11648,
    prop: { gj: 200, fy: 40, mz: 110, ds: 110 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
