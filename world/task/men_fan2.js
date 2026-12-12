this.inherits(USERTASK);
this.id = "men_fan2";
this.sort = 30;

this.FB = 4;
this.SEEN = "men_seen_men_fan";

this.done = function (me) {
    return me.query_temp("fbc_0_" + this.FB, 0) > 0 && me.query_temp(this.SEEN, 0) >= 2;
};

this.query_title = function (me) {
    if (this.done(me)) return "<hic>矾楼的复命：已成</hic>";
    if (me.query_temp("fbc_0_" + this.FB, 0) > 0) return "<hic>矾楼的复命：回去说一声</hic>";
    return "<hic>矾楼的复命：先把活做完</hic>";
};

this.query_desc = function (me) {
    return "活做完了，得回去说一声。执录人不催，可有些话只在当面才说。\n"
        + "<mem>先清一趟矾楼指的那座墟，再回矾楼内堂说一句 qiulu。</mem>\n"
        + "奖励：20000 潜能，一本《塔顶静》。";
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    return this.done(me) ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return me.notify("你无法完成。");
    if (!this.done(me)) return me.notify("活还没做完，或者还没回去说一声。");
    me.add_exp(0, 20000);
    var book = OBJ.CREATE("book/book#mi_ta_ding", 1);
    if (book) me.add_obj(book);
    me.notify("<hiy>掌册把册子合上，压在手心：「地窖那本账，底下一半是空的。矾楼卖了一百年的字，自己的账却是空的。」</hiy>");
    me.notify("<wht>他把一枚旧门牌在指间转了半圈：「你也看见了。门牌是六家一起铸的，铸完就分了，谁也不认谁。」</wht>");
    if (book) me.notify("你拿到了" + book.color_name + "。");
    return true;
};

this.giveup = function (me) {
    me.notify("掌册没抬头：活不催你。");
};
