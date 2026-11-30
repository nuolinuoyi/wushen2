this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "落雁断崖里常见的东西。它不主动，但你走近就动了。",
    title: "落雁断崖",
    gender: 0,
    age: 11,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 574,
    max_hp: 13777,
    prop: { gj: 237, fy: 47, mz: 130, ds: 130 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
