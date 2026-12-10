this.inherits(NPC);
this.set({
    name: "影",
    desc: "它在这里待得太久，久到自己成了这里的一部分。它守在无声巷最深的地方，不喊，也不退。",
    title: "无声巷·守",
    gender: 0,
    age: 40,
    score: 100,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 106,
    max_hp: 4235,
    prop: { gj: 30, fy: 6, mz: 17, ds: 17 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
this.set_objects(["eq/t2/cloth", 1, 1]);
this.drop_list = ["book/book#san_dian_yu", "eq/t2/jian", "eq/t2/wrist", "money/gold"];
