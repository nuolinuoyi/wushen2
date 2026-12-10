this.inherits(NPC);
this.set({
    name: "砂啮",
    desc: "九垠裂隙的砂壁一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "九垠裂隙",
    gender: 0,
    age: 12,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 567,
    max_hp: 14746,
    prop: { gj: 240, fy: 48, mz: 132, ds: 132 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
