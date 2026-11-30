this.inherits(NPC);
this.set({
    name: "心兽",
    desc: "守在九垠之心最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "九垠之心·守",
    gender: 0,
    age: 80,
    score: 340,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 10776,
    max_hp: 457962,
    prop: { gj: 3098, fy: 620, mz: 1704, ds: 1704 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
this.set_objects(["eq/t10/cloth", 1, 1]);
this.drop_list = ["book/book#wuzi_xi", "eq/t10/jian", "eq/t10/wrist", "money/gold"];
