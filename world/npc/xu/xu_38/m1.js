this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "无声王座里常见的东西。它不主动，但你走近就动了。",
    title: "无声王座",
    gender: 0,
    age: 11,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4552,
    max_hp: 109246,
    prop: { gj: 1875, fy: 375, mz: 1031, ds: 1031 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
