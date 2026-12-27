/* 同行录（v1.6）：中段九处副本「可选组队 · 同行通道」的同契与里程。
   用法：
     tongxing                看同行录：已同行次数 / 九处同契 / 名号 / 怎么开同行通道
     tongxing <副本名|id>     只看这一处（同契领没领、怎么进） */
this.inherits(COMMAND);
this.command = "tongxing";
this.allow_state = true;
this.allow_busy = true;
this.allow_fight = false;

this.enter = function (me, arg) {
    var T = WORLD.TONGXING;
    if (!T) { me.notify("同行录尚未记下第一笔。"); return; }
    var str = String(arg || "").trim();
    if (!str) {
        var lines = T.panel(me);
        for (var i = 0; i < lines.length; i++) me.notify(lines[i]);
        return;
    }
    var list = T.areas();
    var hit = null;
    for (var k = 0; k < list.length; k++) {
        var a = list[k];
        if (a.id === str || a.name === str || (a.name && a.name.indexOf(str) >= 0)) { hit = a; break; }
    }
    if (!hit) {
        var names = [];
        for (var j = 0; j < list.length; j++) names.push(list[j].name);
        me.notify("<hik>同行录里没有「" + str + "」这一处。九处可选组队副本：" + names.join("、") + "。</hik>");
        return;
    }
    var got = T.got(me, hit);
    me.notify("<hig>—— 同契 · " + hit.name + " ——</hig>");
    me.notify("<wht>同契之礼：玄晶 ×" + T.bonus(hit) + " ＋ 悟道石 ×" + T.FIRST_WS + "　（" + (got ? "<hig>已领</hig>" : "<hik>未领</hik>") + "）</wht>");
    if (got) {
        me.notify("<hiy>" + (T.LINES[hit.id] || "") + "</hiy>");
    } else {
        me.notify("<wht>这一处的同契辞还压在石缝里：与同伴二人以上经「同行通道」走完「" + hit.name + "」（100% 完成度）即可领得。</wht>");
    }
    me.notify("<wht>怎么走：team add <人名> 邀人同行 → 江湖面板（jh）找到这处副本点「组队进入」，或队长直接 cr " + hit.id + " 2 0。</wht>");
};
