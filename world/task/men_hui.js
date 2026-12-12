this.inherits(USERTASK);
this.id = "men_hui";
this.sort = 21;

this.FB = 5;

this.query_title = function (me) {
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>灰塔的活：已成</hic>";
    return "<hic>灰塔的活：灰塔一层</hic>";
};

this.query_desc = function (me) {
    return "灰塔一层的石臼里还有半臼没人收的灰。收灰的人不肯上来。\n"
        + "<mem>下一趟灰塔一层，把这一趟清干净，每间的怪都打了，最深那间的灰塔守也别留下（cr xu_06 0 0，往北一路打过去，最后 cr over 出来）。</mem>\n"
        + "奖励：16000 潜能，一卷注疏残卷。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!(me.query_temp("fbc_0_" + this.FB, 0) > 0)) return me.notify("这一趟还没走完。");
    me.add_exp(0, 16000);
    var obj = me.add_obj("book/zhushu");
    if (obj) me.notify("守灰人把" + obj.unit_name() + "放到你手上。");
    return true;
};

this.giveup = function (me) {
    me.notify("守灰人没抬头：守灰人抬了抬下巴：石臼空着，我就当你来过。");
};
