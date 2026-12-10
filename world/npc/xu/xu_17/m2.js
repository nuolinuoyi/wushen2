this.inherits(NPC);
this.set({
    name: "伙计",
    desc: "矾楼金库的暗格一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "矾楼金库",
    gender: 0,
    age: 12,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 164,
    max_hp: 4259,
    prop: { gj: 69, fy: 14, mz: 38, ds: 38 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
