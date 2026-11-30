this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "砂底墓里常见的东西。它不主动，但你走近就动了。",
    title: "砂底墓",
    gender: 0,
    age: 11,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 718,
    max_hp: 17234,
    prop: { gj: 296, fy: 59, mz: 163, ds: 163 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
