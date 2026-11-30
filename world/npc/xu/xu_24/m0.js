this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "矾楼天台里常见的东西。它一直在动，像被风推着。",
    title: "矾楼天台",
    gender: 0,
    age: 10,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 679,
    max_hp: 13580,
    prop: { gj: 272, fy: 54, mz: 149, ds: 149 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
