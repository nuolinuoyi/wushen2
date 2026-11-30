this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "长御旧垒里常见的东西。它不主动，但你走近就动了。",
    title: "长御旧垒",
    gender: 0,
    age: 11,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 134,
    max_hp: 3216,
    prop: { gj: 55, fy: 11, mz: 30, ds: 30 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
