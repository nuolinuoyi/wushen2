this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "无声镜厅里常见的东西。它一直在动，像被风推着。",
    title: "无声镜厅",
    gender: 0,
    age: 10,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 222,
    max_hp: 4434,
    prop: { gj: 89, fy: 18, mz: 49, ds: 49 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
