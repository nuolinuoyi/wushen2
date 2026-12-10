this.inherits(NPC);
this.set({
    name: "无字客",
    desc: "无声墓园的钟楼下一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "无声墓园",
    gender: 0,
    age: 11,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 985,
    max_hp: 21671,
    prop: { gj: 406, fy: 81, mz: 223, ds: 223 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
