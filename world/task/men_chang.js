this.inherits(USERTASK);
this.id = "men_chang";
this.sort = 22;

this.FB = 6;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>长御的活：已成</hic>";
    return "<hic>长御的活：长御营</hic>";
};

this.query_desc = function (me) {
    return "长御营的旗还插着，可营里的人早就不是长御的人了。旗得有人拔回来。\n"
        + "<mem>下一趟长御营，把这一趟清干净，每间的怪都打了，最深那间的营中老兵也别留下（cr xu_07 0 0，往北一路打过去，最后 cr over 出来）。</mem>\n"
        + "奖励：18000 潜能，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("这一趟还没走完。");
    me.add_exp(0, 18000);
    var obj = me.add_obj("book/zhushu");
    if (obj) me.notify("旗录官把" + obj.unit_name() + "放到你手上。");
    return true;
};

this.giveup = function (me) {
    me.notify("旗录官没抬头：旗录官只说一句：旗不能留在别人手里。");
};
