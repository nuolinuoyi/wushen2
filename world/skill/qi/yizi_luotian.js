/* 一子落天（蓝·器诀·气）—— 天元局的星石子捡了三百年子，捡出一手投子的本事：一子点眼，二子提气。 */
this.inherits(SKILL);
this.id = "yizi_luotian";
this.name = "一子落天";
this.grade = 2;
this.can_enables = ["throwing"];
this.lianxi_level = 1;
this.desc = "天元局边上的星石子里，有个一辈子替人捡子的老童，捡了三百年，把旁人落下的每一子都记在心里。后来他不捡了，改在棋坪边上坐着，拈着一枚子，看的是过路人身上那几处「气」——人身上总有几个气口，泄了一个不打紧，两个都堵上，这一块棋便死了。他教人的手法极素：指间拈子，屈指一弹，先落一子「点星」堵住气眼，再补一子把最后的空隙也填死，然后轻轻一提，整块棋便从棋盘上离了地。子从指间出去时轻得像一片雪，落下去时却像整片夜空跟着压下来——天元局里没有重手，重的是那一声「啪」。";
this.xuanzhu_desc = "来历：天元局星坪边有一堆没人收的旧棋子，堆得半人高，每一枚都被摩挲得温润发亮，像是被同一只手捡了又放下、放下又捡了三百年。";
this.query_enable_prop = function (lv) {
    return { throwing: { gj: Math.round(lv * 2.5), mz: Math.round(lv * 1.5), bj_per: Math.floor(lv / 120), ds: Math.round(lv * 0.4) } };
};
const C = WORLD.COMBAT;
const QI = "气：气口被堵，每层闪避-6%，上限2层；「提子」可将其尽数提走";
function addQi(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "xz_yz_qi", "气", 2, { prop: { ds_per: -6 }, desc: QI, duration: 10000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 30) addQi(target, 1);
};
this.pfm = {
    dianxing: {
        name: "点星",
        distime: 8000, mp: 30, release_time: 250,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N两指拈住一枚星子，不紧不慢地朝$n身前空处一弹——子未到，$n便觉那一处先暗了一暗，像有一格棋盘被人悄悄占了去——「点星」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 5200), attack_msg: "" });
            addQi(target, 1);
            WORLD.XZ.buff(me, "xz_dianxing_st", "星眼", 6000, { mz_per: 12 }, "星眼：子已落定，眼里便只剩那一处空，命中+12%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "弹出一子点眼：造成伤害并给目标叠 1 层【气】（闪避-6%）；6秒内自身命中+12%。"; }
    },
    tizi: {
        name: "提子",
        distime: 14000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "xz_yz_qi");
            if (n < 2) { me.notify("气未堵满，这一提提不动。"); return false; }
            C.take(target, "xz_yz_qi");
            me.send_room("<hic>$N指尖又拈起一枚子，在掌心掂了掂，忽然并指弹出；那枚子正落在$n身上最后一处空当里，两处气口一齐堵死，$n像整块棋被人从棋盘上轻轻提起，浑身一空——「提子」！</hic>", target);
            for (let i = 0; i < n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.9 + n * 0.26 + lv / 5600), no_dodge: i === n - 1, attack_msg: "" });
            }
            if (target.hp > 0) addQi(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【气】≥2层：提走全部【气】，连击 层数 发（每发 +26% 威力），末发无视闪避；提毕再补 1 层【气】。"; }
    }
};