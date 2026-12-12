this.inherits(USERTASK);
this.id = "men_wu";
this.sort = 25;

this.FB = 9;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>无声的活：已成</hic>";
    return "<hic>无声的活：无声巷</hic>";
};

this.query_desc = function (me) {
    return "巷尾那张纸送错了人。收回来，别拆。\n"
        + "<mem>下一趟无声巷，把这一趟清干净，每间的怪都打了，最深那间的巷尾收命人也别留下（cr xu_10 0 0，往北一路打过去，最后 cr over 出来）。</mem>\n"
        + "奖励：24000 潜能，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("这一趟还没走完。");
    me.add_exp(0, 24000);
    var obj = me.add_obj("book/zhushu");
    if (obj) me.notify("收笺人把" + obj.unit_name() + "放到你手上。");
    return true;
};

this.giveup = function (me) {
    me.notify("收笺人没抬头：收笺人把纸推过来又收回去：你只要走一趟，不要问里面写了什么。");
};
