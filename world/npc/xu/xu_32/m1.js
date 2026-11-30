this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "落雁风场里常见的东西。它不主动，但你走近就动了。",
    title: "落雁风场",
    gender: 0,
    age: 11,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2079,
    max_hp: 49906,
    prop: { gj: 857, fy: 171, mz: 471, ds: 471 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
