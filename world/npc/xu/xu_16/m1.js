this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "无声镜厅里常见的东西。它不主动，但你走近就动了。",
    title: "无声镜厅",
    gender: 0,
    age: 11,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 222,
    max_hp: 5321,
    prop: { gj: 91, fy: 18, mz: 50, ds: 50 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
