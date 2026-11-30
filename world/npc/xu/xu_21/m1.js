this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "长御烽台里常见的东西。它不主动，但你走近就动了。",
    title: "长御烽台",
    gender: 0,
    age: 11,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 410,
    max_hp: 9848,
    prop: { gj: 169, fy: 34, mz: 93, ds: 93 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
