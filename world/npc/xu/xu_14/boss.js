this.inherits(NPC);
this.set({
    name: "缄默者",
    desc: "守在灰塔三层最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "灰塔三层·守",
    gender: 0,
    age: 45,
    score: 130,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 254,
    max_hp: 10776,
    prop: { gj: 73, fy: 15, mz: 40, ds: 40 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
this.set_objects(["eq/t3/cloth", 1, 1]);
this.drop_list = ["book/book#tun_guang", "eq/t3/jian", "eq/t3/wrist", "money/gold"];
