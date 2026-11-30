this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "九垠之心里常见的东西。它不主动，但你走近就动了。",
    title: "九垠之心",
    gender: 0,
    age: 11,
    score: 60,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 6735,
    max_hp: 161634,
    prop: { gj: 2775, fy: 555, mz: 1526, ds: 1526 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
