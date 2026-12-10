this.inherits(NPC);
this.set({
    name: "石阶兽",
    desc: "灰塔深井的井道一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "灰塔深井",
    gender: 0,
    age: 12,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 265,
    max_hp: 6878,
    prop: { gj: 112, fy: 22, mz: 62, ds: 62 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.drop_list = ["res/bone", "money/gold"];
