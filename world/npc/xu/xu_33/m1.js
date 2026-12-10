this.inherits(NPC);
this.set({
    name: "柜后手",
    desc: "矾楼浮船的廊道一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "矾楼浮船",
    gender: 0,
    age: 11,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1453,
    max_hp: 31957,
    prop: { gj: 598, fy: 120, mz: 329, ds: 329 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
