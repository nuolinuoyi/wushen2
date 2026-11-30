this.inherits(NPC);
this.set({
    name: "塔主",
    desc: "守在灰塔塔顶最深处的那个。它不喊，也不退，只是站在那里，等你先动。",
    title: "灰塔塔顶·守",
    gender: 0,
    age: 60,
    score: 220,
    family: FAMILIES.MONSTER,
    level: 3450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1901,
    max_hp: 80800,
    prop: { gj: 547, fy: 109, mz: 301, ds: 301 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
this.set_objects(["eq/t6/cloth", 1, 1]);
this.drop_list = ["book/book#tun_ye", "eq/t6/jian", "eq/t6/wrist", "money/gold"];
