this.inherits(NPC);
this.set({
    name: "无主仆",
    desc: "沉城的后院一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "沉城",
    gender: 0,
    age: 12,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 834,
    max_hp: 21693,
    prop: { gj: 354, fy: 71, mz: 195, ds: 195 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
