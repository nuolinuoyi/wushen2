this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "空渡旧港里常见的东西。它不主动，但你走近就动了。",
    title: "空渡旧港",
    gender: 0,
    age: 11,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1005,
    max_hp: 24110,
    prop: { gj: 414, fy: 83, mz: 228, ds: 228 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
