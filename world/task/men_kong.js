this.inherits(USERTASK);
this.id = "men_kong";
this.sort = 24;

this.FB = 8;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>空渡的活：已成</hic>";
    return "<hic>空渡的活：空渡桥下</hic>";
};

this.query_desc = function (me) {
    return "空渡在桥下留了一批兵器，说好谁去取谁拿一半。三年了没人去。\n"
        + "<mem>下一趟空渡桥下，把这一趟清干净，每间的怪都打了，最深那间的桥下拾武人也别留下（cr xu_09 0 0，往北一路打过去，最后 cr over 出来）。</mem>\n"
        + "奖励：22000 潜能，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("这一趟还没走完。");
    me.add_exp(0, 22000);
    var obj = me.add_obj("book/zhushu");
    if (obj) me.notify("渡口记名把" + obj.unit_name() + "放到你手上。");
    return true;
};

this.giveup = function (me) {
    me.notify("渡口记名没抬头：记名把木牌上你的名字圈了一笔：拿到了，这一笔就擦掉。");
};
