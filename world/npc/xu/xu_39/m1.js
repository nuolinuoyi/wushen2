this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "落雁绝壁里常见的东西。它不主动，但你走近就动了。",
    title: "落雁绝壁",
    gender: 0,
    age: 11,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 5384,
    max_hp: 129216,
    prop: { gj: 2218, fy: 444, mz: 1220, ds: 1220 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
