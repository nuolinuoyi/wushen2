this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "九垠裂隙里常见的东西。它一直在动，像被风推着。",
    title: "九垠裂隙",
    gender: 0,
    age: 10,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 849,
    max_hp: 16987,
    prop: { gj: 340, fy: 68, mz: 187, ds: 187 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
