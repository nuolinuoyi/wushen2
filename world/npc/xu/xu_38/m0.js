this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "无声王座里常见的东西。它一直在动，像被风推着。",
    title: "无声王座",
    gender: 0,
    age: 10,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4552,
    max_hp: 91038,
    prop: { gj: 1821, fy: 364, mz: 1001, ds: 1001 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
