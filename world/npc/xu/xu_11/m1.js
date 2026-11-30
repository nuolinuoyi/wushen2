this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "砂下城里常见的东西。它不主动，但你走近就动了。",
    title: "砂下城",
    gender: 0,
    age: 11,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 101,
    max_hp: 2431,
    prop: { gj: 42, fy: 8, mz: 23, ds: 23 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
