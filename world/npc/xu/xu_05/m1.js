this.inherits(NPC);
this.set({
    name: "看门人",
    desc: "矾楼地窖的货架后一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "矾楼地窖",
    gender: 0,
    age: 11,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 39,
    max_hp: 851,
    prop: { gj: 16, fy: 3, mz: 9, ds: 9 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
this.drop_list = ["res/bone", "money/gold"];
