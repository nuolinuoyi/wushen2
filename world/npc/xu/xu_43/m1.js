this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "长御最后城里常见的东西。它不主动，但你走近就动了。",
    title: "长御最后城",
    gender: 0,
    age: 11,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 15591,
    max_hp: 374187,
    prop: { gj: 6424, fy: 1285, mz: 3533, ds: 3533 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
