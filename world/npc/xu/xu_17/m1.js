this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "矾楼金库里常见的东西。它不主动，但你走近就动了。",
    title: "矾楼金库",
    gender: 0,
    age: 11,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 234,
    max_hp: 5627,
    prop: { gj: 97, fy: 19, mz: 53, ds: 53 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
