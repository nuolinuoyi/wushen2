this.inherits(OBJ);
this.set({
    unit: "包",
    name: "还砂散",
    desc: "一小包灰白的粉，闻着有股淡淡的铁味。砂城里的人受了伤，先冲一包这个。",
    value: 120
});
this.otype = 1;
this.allow_fight = true;
this.distime = 3000;
this.action_msg = "吃";
this.on_use = function (me) {
    if (me.hp >= me.max_hp) return me.notify_fail("你身上没伤，不必吃这个。");
    var v = Math.round(me.max_hp * 0.3);
    if (v < 1) v = 1;
    me.hp += v;
    if (me.hp > me.max_hp) me.hp = me.max_hp;
    me.notify("<hig>你把还砂散倒进嘴里，砂味顺着喉咙下去，伤口收了一点。</hig>");
    me.notify_hp();
}
