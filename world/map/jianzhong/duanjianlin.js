this.inherits(ROOM);
this.set({
    name: "断剑林",
    desc: "这里是真正的剑的森林。成千上万柄断剑从地里斜斜地插出来，高的过头顶，矮的只露一截剑柄。剑身早已锈蚀，却仍固执地朝着同一个方向倾斜，像一片被风定格的芦苇荡。走在剑与剑之间，会有极轻的鸣响贴着耳尖滑过，有时是一声清越的剑吟，有时只是一声叹息。",
    exits: { north: "jianzhong/jianxintai", south: "jianzhong/rukou" }
});
this.set_npc("npc/jianzhong/canjianling", "npc/jianzhong/jiankui", "npc/jianzhong/jianwei");
