this.inherits(NPC);
this.set({
    name: "守路的兽",
    desc: "空渡桥下里常见的东西。它不主动，但你走近就动了。",
    title: "空渡桥下",
    gender: 0,
    age: 11,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 77,
    max_hp: 1838,
    prop: { gj: 32, fy: 6, mz: 17, ds: 17 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
this.drop_list = ["res/bone", "money/gold"];
