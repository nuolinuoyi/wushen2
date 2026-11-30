this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "落雁马场里常见的东西。它不主动，但你走近就动了。",
    title: "落雁马场",
    gender: 0,
    age: 11,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 187,
    max_hp: 4499,
    prop: { gj: 77, fy: 15, mz: 42, ds: 42 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
