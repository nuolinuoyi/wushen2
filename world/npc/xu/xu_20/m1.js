this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "灰塔深井里常见的东西。它不主动，但你走近就动了。",
    title: "灰塔深井",
    gender: 0,
    age: 11,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 388,
    max_hp: 9312,
    prop: { gj: 160, fy: 32, mz: 88, ds: 88 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
