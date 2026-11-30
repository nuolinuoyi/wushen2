this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "矾楼天台里常见的东西。它不主动，但你走近就动了。",
    title: "矾楼天台",
    gender: 0,
    age: 11,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 679,
    max_hp: 16296,
    prop: { gj: 280, fy: 56, mz: 154, ds: 154 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
