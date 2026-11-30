this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "长御天关里常见的东西。它不主动，但你走近就动了。",
    title: "长御天关",
    gender: 0,
    age: 11,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3848,
    max_hp: 92362,
    prop: { gj: 1586, fy: 317, mz: 872, ds: 872 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
