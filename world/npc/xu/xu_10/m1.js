this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "无声巷里常见的东西。它不主动，但你走近就动了。",
    title: "无声巷",
    gender: 0,
    age: 11,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 86,
    max_hp: 2055,
    prop: { gj: 35, fy: 7, mz: 19, ds: 19 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
