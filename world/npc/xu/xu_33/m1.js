this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "矾楼浮船里常见的东西。它不主动，但你走近就动了。",
    title: "矾楼浮船",
    gender: 0,
    age: 11,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2199,
    max_hp: 52778,
    prop: { gj: 906, fy: 181, mz: 498, ds: 498 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
