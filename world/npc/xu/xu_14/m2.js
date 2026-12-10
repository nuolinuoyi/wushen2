this.inherits(NPC);
this.set({
    name: "苦修者",
    desc: "灰塔三层的暗梯一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "灰塔三层",
    gender: 0,
    age: 12,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 114,
    max_hp: 2963,
    prop: { gj: 48, fy: 10, mz: 27, ds: 27 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
this.drop_list = ["res/bone", "money/gold"];
