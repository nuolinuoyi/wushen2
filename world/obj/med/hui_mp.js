this.inherits(OBJ);
this.set({
    unit: "包",
    name: "回气散",
    desc: "一小包细白的面，入口发凉。走长路的人揣两包在袖子里，气短的时候含一口。",
    value: 90
});
this.otype = 1;
this.allow_fight = true;
this.distime = 3000;
this.action_msg = "吃";
this.on_use = function (me) {
    if (me.mp >= me.max_mp) return me.notify_fail("你气还足，不必吃这个。");
    var v = Math.round(me.max_mp * 0.3);
    if (v < 1) v = 1;
    me.mp += v;
    if (me.mp > me.max_mp) me.mp = me.max_mp;
    me.notify("<hig>你含了一口回气散，凉气从舌根往下走，胸口松开了。</hig>");
}
