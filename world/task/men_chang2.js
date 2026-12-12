this.inherits(USERTASK);
this.id = "men_chang2";
this.sort = 32;

this.FB = 6;
this.SEEN = "men_seen_men_chang";

this.done = function (me) {
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 && me.query_temp(this.SEEN, 0) >= 2;
};

this.query_title = function (me) {
    if (this.done(me)) return "<hic>长御的复命：已成</hic>";
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>长御的复命：回去说一声</hic>";
    return "<hic>长御的复命：先把活做完</hic>";
};

this.query_desc = function (me) {
    return "活做完了，得回去说一声。执录人不催，可有些话只在当面才说。\n"
        + "<mem>先清一趟长御指的那座墟，再回长御内堂说一句 qiulu。</mem>\n"
        + "奖励：24000 潜能，一本《无风起》。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.done(me) ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!this.done(me)) return me.notify("活还没做完，或者还没回去说一声。");
    me.add_exp(0, 24000);
    var book = OBJ.CREATE("book/book#mi_wu_feng_qi", 1);
    if (book) me.add_obj(book);
    me.notify("<hiy>旗录官接过旗，没有展开，先用手背擦了擦杆上的土：「长御的旗，不该插在别人的营里。」</hiy>");
    me.notify("<wht>他把旗杆立回原位：「这旗还有一半，剩下一半在皇陵。你走得到那儿，再来说话。」</wht>");
    if (book) me.notify("你拿到了" + book.color_name + "。");
    return true;
};

this.giveup = function (me) {
    me.notify("旗录官没抬头：活不催你。");
};
