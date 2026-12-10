this.inherits(NPC);
this.set({
    name: "守库人",
    desc: "矾楼天台的梯口一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "矾楼天台",
    gender: 0,
    age: 11,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 455,
    max_hp: 10019,
    prop: { gj: 188, fy: 38, mz: 103, ds: 103 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
