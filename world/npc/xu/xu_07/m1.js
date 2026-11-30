this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "长御营里常见的东西。它不主动，但你走近就动了。",
    title: "长御营",
    gender: 0,
    age: 11,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 55,
    max_hp: 1313,
    prop: { gj: 23, fy: 5, mz: 12, ds: 12 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
