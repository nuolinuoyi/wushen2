this.inherits(NPC);
this.set({
    name: "落水客",
    desc: "空渡天梯的旧船坞一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "空渡天梯",
    gender: 0,
    age: 11,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2028,
    max_hp: 44621,
    prop: { gj: 836, fy: 167, mz: 460, ds: 460 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
