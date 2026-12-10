this.inherits(NPC);
this.set({
    name: "井下客",
    desc: "灰塔无光层的二层梯口一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "灰塔无光层",
    gender: 0,
    age: 11,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2397,
    max_hp: 52738,
    prop: { gj: 988, fy: 198, mz: 543, ds: 543 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
