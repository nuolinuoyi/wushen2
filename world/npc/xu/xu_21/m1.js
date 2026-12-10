this.inherits(NPC);
this.set({
    name: "关下影",
    desc: "长御烽台的兵器堆一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "长御烽台",
    gender: 0,
    age: 11,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 279,
    max_hp: 6142,
    prop: { gj: 115, fy: 23, mz: 63, ds: 63 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
