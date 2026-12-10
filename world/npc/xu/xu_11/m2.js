this.inherits(NPC);
this.set({
    name: "褐砂虫",
    desc: "砂下城的砂眼一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "砂下城",
    gender: 0,
    age: 12,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 76,
    max_hp: 1987,
    prop: { gj: 32, fy: 6, mz: 18, ds: 18 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
