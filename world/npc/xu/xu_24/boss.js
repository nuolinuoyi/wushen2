this.inherits(NPC);
this.set({
    name: "楼主影",
    desc: "守在矾楼天台最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "矾楼天台·守",
    gender: 0,
    age: 55,
    score: 190,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1086,
    max_hp: 46171,
    prop: { gj: 312, fy: 62, mz: 172, ds: 172 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
this.set_objects(["eq/t5/cloth", 1, 1]);
this.drop_list = ["book/book#yi_xian_tian", "eq/t5/jian", "eq/t5/wrist", "money/gold"];
