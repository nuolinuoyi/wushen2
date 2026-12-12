this.inherits(USERTASK);
this.id = "men_wu2";
this.sort = 35;

this.FB = 9;
this.SEEN = "men_seen_men_wu";

this.done = function (me) {
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 && me.query_temp(this.SEEN, 0) >= 2;
};

this.query_title = function (me) {
    if (this.done(me)) return "<hic>无声的复命：已成</hic>";
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>无声的复命：回去说一声</hic>";
    return "<hic>无声的复命：先把活做完</hic>";
};

this.query_desc = function (me) {
    return "活做完了，得回去说一声。执录人不催，可有些话只在当面才说。\n"
        + "<mem>先清一趟无声指的那座墟，再回无声内堂说一句 qiulu。</mem>\n"
        + "奖励：30000 潜能，一本《暗里一口》。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.done(me) ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!this.done(me)) return me.notify("活还没做完，或者还没回去说一声。");
    me.add_exp(0, 30000);
    var book = OBJ.CREATE("book/book#mi_an_li", 1);
    if (book) me.add_obj(book);
    me.notify("<hiy>收笺人接过那张纸，没有拆，直接放进灯里：「送错的东西，烧掉最干净。」</hiy>");
    me.notify("<wht>他看着纸烧完：「无声只接一种委托。接之前先想清楚，做完不留名字，也不留退路。」</wht>");
    if (book) me.notify("你拿到了" + book.color_name + "。");
    return true;
};

this.giveup = function (me) {
    me.notify("收笺人没抬头：活不催你。");
};
