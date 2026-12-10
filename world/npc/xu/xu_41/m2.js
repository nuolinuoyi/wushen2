this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "九垠之心的砂沟一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "九垠之心",
    gender: 0,
    age: 12,
    score: 60,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4428,
    max_hp: 115128,
    prop: { gj: 1877, fy: 375, mz: 1033, ds: 1033 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
