this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "九垠裂隙里常见的东西。它一直在动，像被风推着。",
    title: "九垠裂隙",
    gender: 0,
    age: 12,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 849,
    max_hp: 23781,
    prop: { gj: 360, fy: 72, mz: 198, ds: 198 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
