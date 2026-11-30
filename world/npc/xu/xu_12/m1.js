this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "铁鸦巢里常见的东西。它不主动，但你走近就动了。",
    title: "铁鸦巢",
    gender: 0,
    age: 11,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 120,
    max_hp: 2875,
    prop: { gj: 49, fy: 10, mz: 27, ds: 27 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
