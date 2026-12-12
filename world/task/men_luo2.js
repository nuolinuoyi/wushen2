this.inherits(USERTASK);
this.id = "men_luo2";
this.sort = 33;

this.FB = 7;
this.SEEN = "men_seen_men_luo";

this.done = function (me) {
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 && me.query_temp(this.SEEN, 0) >= 2;
};

this.query_title = function (me) {
    if (this.done(me)) return "<hic>落雁的复命：已成</hic>";
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>落雁的复命：回去说一声</hic>";
    return "<hic>落雁的复命：先把活做完</hic>";
};

this.query_desc = function (me) {
    return "活做完了，得回去说一声。执录人不催，可有些话只在当面才说。\n"
        + "<mem>先清一趟落雁指的那座墟，再回落雁内堂说一句 qiulu。</mem>\n"
        + "奖励：26000 潜能，一本《回手》。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.done(me) ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!this.done(me)) return me.notify("活还没做完，或者还没回去说一声。");
    me.add_exp(0, 26000);
    var book = OBJ.CREATE("book/book#mi_hui_shou", 1);
    if (book) me.add_obj(book);
    me.notify("<hiy>马录头听完就笑，笑完把刀放下：「对岸那人说的话，我记了三年。今天算听见了。」</hiy>");
    me.notify("<wht>他往草席上一坐：「落雁没有山门，谁走谁留都随意。你要真想留下，先把刀练到不用想。」</wht>");
    if (book) me.notify("你拿到了" + book.color_name + "。");
    return true;
};

this.giveup = function (me) {
    me.notify("马录头没抬头：活不催你。");
};
