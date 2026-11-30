this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "九垠裂隙里常见的东西。它不主动，但你走近就动了。",
    title: "九垠裂隙",
    gender: 0,
    age: 11,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 849,
    max_hp: 20384,
    prop: { gj: 350, fy: 70, mz: 192, ds: 192 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
