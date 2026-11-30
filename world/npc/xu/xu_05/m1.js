this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "矾楼地窖里常见的东西。它不主动，但你走近就动了。",
    title: "矾楼地窖",
    gender: 0,
    age: 11,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 44,
    max_hp: 1050,
    prop: { gj: 18, fy: 4, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
