this.inherits(ROOM);
this.set({
    name: "石门",
    desc: "一道孤零零立在灰白里的石门，两根门柱粗朴厚重，门楣上没有字，连一道刻痕也没有。门下没有门扇，门里门外望出去是一模一样的灰白，分不清哪边是来处，哪边是去处。门前的石阶被踩得极光滑，阶面上隐隐看得见无数走过的人留下的脚印，有的深，有的浅，有的只落了半个脚尖——像是走到这里，忽然犹豫了。",
    exits: { north: "wangyan/dujinglang" }
});
this.set_npc("npc/wangyan/wanshiseng", "npc/wangyan/wanshiseng", "npc/wangyan/wanshiseng");
