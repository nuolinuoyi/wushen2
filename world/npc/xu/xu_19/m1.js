this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "空渡废寺里常见的东西。它不主动，但你走近就动了。",
    title: "空渡废寺",
    gender: 0,
    age: 11,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 328,
    max_hp: 7873,
    prop: { gj: 135, fy: 27, mz: 74, ds: 74 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
