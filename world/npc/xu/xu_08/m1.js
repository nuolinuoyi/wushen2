this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "落雁渡里常见的东西。它不主动，但你走近就动了。",
    title: "落雁渡",
    gender: 0,
    age: 11,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 65,
    max_hp: 1554,
    prop: { gj: 27, fy: 5, mz: 15, ds: 15 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
