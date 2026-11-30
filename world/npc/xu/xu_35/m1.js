this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "空渡天梯里常见的东西。它不主动，但你走近就动了。",
    title: "空渡天梯",
    gender: 0,
    age: 11,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3077,
    max_hp: 73838,
    prop: { gj: 1268, fy: 254, mz: 697, ds: 697 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
