// 墟内书架：每个墟最深一间的角落都有一架，翻一次给两页同枢的旁门录。
// 它自己捡不走，按「墟」记一次性，翻过的墟不再给。
this.inherits(OBJ);
this.set({
    unit: "架",
    name: "书架",
    desc: "一只钉在墙上的木架，三层，横板被砂磨得发白。架上散着几页砂纸，边角都卷了。",
    value: 0,
    grade: 0,
    no_get: true
});

// 从当前墟的掉落表里认出这是哪个武枢
function base_of(me) {
    var area = me.environment && me.environment.parent;
    if (!area || !area.drops) return null;
    for (var i = 0; i < area.drops.length; i++) {
        var m = /^book\/book#([a-z0-9_]+)$/.exec(area.drops[i]);
        if (!m) continue;
        var sk = WORLD.SKILLS[m[1]];
        if (sk && sk.can_enables && sk.can_enables.length) return { base: sk.can_enables[0], self: sk.id };
    }
    return null;
}

this.add_action("翻", "翻一翻", function (me) {
    var info = base_of(me);
    if (!info) return me.notify("架上是空的。");
    var area = me.environment.parent;
    var key = "shujia_" + area.id;
    if (me.query_temp(key)) return me.notify("这一架你已经翻过了。架上只剩空的横板。");

    // 同枢、同一档上下，挑两本不是这一墟掉落的那本
    var pool = [];
    for (var id in WORLD.SKILLS) {
        var sk = WORLD.SKILLS[id];
        if (!sk || sk.type !== SKILL_TYPES.SKILL) continue;
        if (!sk.can_enables || sk.can_enables.indexOf(info.base) < 0) continue;
        if (sk.id === info.self) continue;
        pool.push(sk);
    }
    if (!pool.length) return me.notify("架上的纸都粘在一起了，揭不开。");
    var got = [];
    for (var i = 0; i < 2 && pool.length; i++) {
        var pick = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
        var book = OBJ.CREATE("book/book#" + pick.id, 1);
        if (!book) continue;
        me.add_obj(book);
        got.push(book.color_name);
    }
    if (!got.length) return me.notify("架上的纸都粘在一起了，揭不开。");
    me.set_temp(key, 1);
    me.send_room("$N在书架上翻了一阵，抽出" + got.join("、") + "。", me);
    return me.notify("<hig>你从书架上抽到 " + got.join("、") + "。</hig>");
});
