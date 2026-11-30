this.inherits(NPC);
this.set({
    name: "裂隙兽",
    desc: "守在九垠裂隙最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "九垠裂隙·守",
    gender: 0,
    age: 60,
    score: 220,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1359,
    max_hp: 57755,
    prop: { gj: 391, fy: 78, mz: 215, ds: 215 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
this.set_objects(["eq/t6/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_bai", "eq/t6/jian", "eq/t6/wrist", "money/gold"];
