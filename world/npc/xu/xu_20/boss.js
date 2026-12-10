this.inherits(NPC);
this.set({
    name: "井主",
    desc: "它的手一直攥着，没松开过。它守在灰塔深井最深的地方，不喊，也不退。",
    title: "灰塔深井·守",
    gender: 0,
    age: 50,
    score: 160,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 423,
    max_hp: 16930,
    prop: { gj: 122, fy: 24, mz: 67, ds: 67 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
this.set_objects(["eq/t4/cloth", 1, 1]);
this.drop_list = ["book/book#lie_gu", "eq/t4/jian", "eq/t4/wrist", "money/gold"];
