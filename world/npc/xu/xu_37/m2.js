this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御天关的兵器堆一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御天关",
    gender: 0,
    age: 12,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2535,
    max_hp: 65899,
    prop: { gj: 1075, fy: 215, mz: 591, ds: 591 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
