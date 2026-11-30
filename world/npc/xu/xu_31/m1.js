this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "长御皇陵里常见的东西。它不主动，但你走近就动了。",
    title: "长御皇陵",
    gender: 0,
    age: 11,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1758,
    max_hp: 42193,
    prop: { gj: 724, fy: 145, mz: 398, ds: 398 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
