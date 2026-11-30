this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "灰塔之巅里常见的东西。它不主动，但你走近就动了。",
    title: "灰塔之巅",
    gender: 0,
    age: 11,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 11786,
    max_hp: 282859,
    prop: { gj: 4856, fy: 971, mz: 2671, ds: 2671 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
