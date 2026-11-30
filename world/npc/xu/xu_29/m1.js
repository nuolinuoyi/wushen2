this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "沉城里常见的东西。它不主动，但你走近就动了。",
    title: "沉城",
    gender: 0,
    age: 11,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1257,
    max_hp: 30159,
    prop: { gj: 518, fy: 104, mz: 285, ds: 285 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
