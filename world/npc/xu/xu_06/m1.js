this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "灰塔一层里常见的东西。它不主动，但你走近就动了。",
    title: "灰塔一层",
    gender: 0,
    age: 11,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 49,
    max_hp: 1174,
    prop: { gj: 20, fy: 4, mz: 11, ds: 11 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
