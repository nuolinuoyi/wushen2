this.inherits(USERTASK);
this.id = "men_kong2";
this.sort = 34;

this.FB = 8;
this.SEEN = "men_seen_men_kong";

this.done = function (me) {
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 && me.query_temp(this.SEEN, 0) >= 2;
};

this.query_title = function (me) {
    if (this.done(me)) return "<hic>空渡的复命：已成</hic>";
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>空渡的复命：回去说一声</hic>";
    return "<hic>空渡的复命：先把活做完</hic>";
};

this.query_desc = function (me) {
    return "活做完了，得回去说一声。执录人不催，可有些话只在当面才说。\n"
        + "<mem>先清一趟空渡指的那座墟，再回空渡内堂说一句 qiulu。</mem>\n"
        + "奖励：28000 潜能，一本《山不动》。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.done(me) ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!this.done(me)) return me.notify("活还没做完，或者还没回去说一声。");
    me.add_exp(0, 28000);
    var book = OBJ.CREATE("book/book#mi_shan_bu_dong", 1);
    if (book) me.add_obj(book);
    me.notify("<hiy>记名把木牌翻过来，用指甲刮掉你名字那一圈：「桥底下那批兵器，你带回来一半，就够了。」</hiy>");
    me.notify("<wht>他把木牌挂回去：「空渡的人不讲拜师。你救过一个，他就记你一辈子。」</wht>");
    if (book) me.notify("你拿到了" + book.color_name + "。");
    return true;
};

this.giveup = function (me) {
    me.notify("渡口记名没抬头：活不催你。");
};
