this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "枯井巷里常见的东西。它不主动，但你走近就动了。",
    title: "枯井巷",
    gender: 0,
    age: 11,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 50,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 26,
    max_hp: 635,
    prop: { gj: 11, fy: 2, mz: 6, ds: 6 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
this.drop_list = ["res/bone", "money/gold"];
