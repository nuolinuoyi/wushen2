this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "九垠裂隙的砂沟一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "九垠裂隙",
    gender: 0,
    age: 11,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 567,
    max_hp: 12478,
    prop: { gj: 234, fy: 47, mz: 129, ds: 129 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
