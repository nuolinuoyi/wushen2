this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "砂海尽头里常见的东西。它不主动，但你走近就动了。",
    title: "砂海尽头",
    gender: 0,
    age: 11,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 6368,
    max_hp: 152837,
    prop: { gj: 2624, fy: 525, mz: 1443, ds: 1443 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
