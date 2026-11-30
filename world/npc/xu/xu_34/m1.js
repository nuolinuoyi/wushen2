this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "砂眼里常见的东西。它不主动，但你走近就动了。",
    title: "砂眼",
    gender: 0,
    age: 11,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2601,
    max_hp: 62426,
    prop: { gj: 1072, fy: 214, mz: 589, ds: 589 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
