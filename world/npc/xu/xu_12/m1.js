this.inherits(NPC);
this.set({
    name: "守墓人",
    desc: "铁鸦巢的碑林一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "铁鸦巢",
    gender: 0,
    age: 11,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 89,
    max_hp: 1949,
    prop: { gj: 36, fy: 7, mz: 20, ds: 20 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
