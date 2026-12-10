this.inherits(NPC);
this.set({
    name: "攀塔人",
    desc: "灰塔之巅的一层回廊一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "灰塔之巅",
    gender: 0,
    age: 11,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 7741,
    max_hp: 170312,
    prop: { gj: 3189, fy: 638, mz: 1754, ds: 1754 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
