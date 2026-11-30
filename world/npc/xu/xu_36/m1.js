this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "灰塔无光层里常见的东西。它不主动，但你走近就动了。",
    title: "灰塔无光层",
    gender: 0,
    age: 11,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3639,
    max_hp: 87335,
    prop: { gj: 1499, fy: 300, mz: 825, ds: 825 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
