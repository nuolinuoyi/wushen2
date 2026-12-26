/* 空枝掌（蓝·掌诀·空枝）—— 空桑林的老桑树早就不长叶了，风一过，满林都是干枝敲干枝的声音；有人听了半辈子，听出一套掌法。 */
this.inherits(SKILL);
this.id = "kongzhi_zhang";
this.name = "空枝掌";
this.grade = 2;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "空桑林里没有一片叶子，枯枝伸向天空，像一只只张开又没抓住什么的手。林边有个砍柴的老人，年轻时也做过一季春梦，后来梦空了，人倒是留下来了；他听枯枝相敲听了半辈子，说那声音不凄凉，是「空得有骨头」。他伸出的手掌永远半蜷着，像握着一截看不见的枯枝：出手时「枯枝」先探，只探不抓，在对手身上点出一处「枯」；点上两处，再出「抽枝」，五指像从枯干里抽出一条新枝，又细又直，专往那两处点过的地方抽。老人说，空枝不结果，可它知道往哪儿长。";
this.xuanzhu_desc = "来历：空桑林最老的一株枯桑上，枝杈间卡着一只磨得发亮的旧木枕，枕面深深凹下去一个人头的形状，凹处落满细尘，轻轻一吹，底下刻着两个字：「空枝」。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 4.2), mz: Math.round(lv * 1.9), bj_per: Math.floor(lv / 82), str: Math.round(lv * 0.38) } };
};
const C = WORLD.COMBAT;
const KU = "枯：被枯枝点出的一处空门，每层防御-4%、闪避-3%，上限3层；「抽枝」可尽数点透";
function addKu(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "kz_ku", "枯", 3, { prop: { fy_per: -4, ds_per: -3 }, desc: KU, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 45) addKu(target, 1);
};
this.pfm = {
    kuzhi: {
        name: "枯枝",
        distime: 7500, mp: 60, release_time: 280,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N五指半蜷，像握着一截看不见的枯枝，掌心朝上轻轻一探，只探不抓，在$n护身劲气上点了一下——「枯枝」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.05 + lv / 4600), attack_msg: "" });
            addKu(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "半蜷探掌：造成约 105% 基础伤害，目标叠 1 层【枯】。"; }
    },
    chouzhi: {
        name: "抽枝",
        distime: 15000, mp: 100, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "kz_ku");
            if (n < 1) { me.notify("对手身上一处枯也没点出来，这一枝抽不出去。"); return false; }
            C.take(target, "kz_ku");
            me.send_room("<hic>$N半蜷的五指陡然伸直，像从枯干里抽出一条新枝，又细又直，照着$n身上那" + n + "处枯点连抽数下，每一下都抽得干脆利落——「抽枝」！</hic>", target);
            let hits = 1 + n;
            for (let i = 0; i < hits; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.62 + n * 0.14 + lv / 6200), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【枯】≥1层：耗尽枯，连抽 1+层数 掌（每掌 62% + 每层 14%）。"; }
    }
};