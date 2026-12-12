this.inherits(USERTASK);
this.id = "men_hui2";
this.sort = 31;

this.FB = 5;
this.SEEN = "men_seen_men_hui";

this.done = function (me) {
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 && me.query_temp(this.SEEN, 0) >= 2;
};

this.query_title = function (me) {
    if (this.done(me)) return "<hic>灰塔的复命：已成</hic>";
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>灰塔的复命：回去说一声</hic>";
    return "<hic>灰塔的复命：先把活做完</hic>";
};

this.query_desc = function (me) {
    return "活做完了，得回去说一声。执录人不催，可有些话只在当面才说。\n"
        + "<mem>先清一趟灰塔指的那座墟，再回灰塔内堂说一句 qiulu。</mem>\n"
        + "奖励：22000 潜能，一本《不松》。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.done(me) ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!this.done(me)) return me.notify("活还没做完，或者还没回去说一声。");
    me.add_exp(0, 22000);
    var book = OBJ.CREATE("book/book#mi_bu_song", 1);
    if (book) me.add_obj(book);
    me.notify("<hiy>守灰人把石臼里的灰扫平：「一层那半臼灰，收了三年。收灰的人不该死在那儿。」</hiy>");
    me.notify("<wht>他抬眼看你：「疼不疼？疼就对了。灰塔的东西，都是拿疼换的。」</wht>");
    if (book) me.notify("你拿到了" + book.color_name + "。");
    return true;
};

this.giveup = function (me) {
    me.notify("守灰人没抬头：活不催你。");
};
