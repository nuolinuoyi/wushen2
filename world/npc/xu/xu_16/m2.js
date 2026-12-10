this.inherits(NPC);
this.set({
    name: "敲钟人",
    desc: "无声镜厅的空座一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "无声镜厅",
    gender: 0,
    age: 12,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 155,
    max_hp: 4042,
    prop: { gj: 66, fy: 13, mz: 36, ds: 36 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
