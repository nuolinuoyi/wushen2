/* 拈花一笑掌（紫·掌法·花）—— 台上讲了千年道，台下只开一朵花；人不说话，花也不说话，可有人偏偏就懂了。 */
this.inherits(SKILL);
this.id = "nianhua_yixiao_zhang";
this.name = "拈花一笑掌";
this.grade = 4;
this.can_enables = ["unarmed"];
this.lianxi_level = 1;
this.desc = "忘言台的石缝里长着一株不按节气开的花，一年只开一回，一回只开半日。守台的老者从不讲经，只在那半日里拈着花梗坐着，谁来了便递给谁看，看懂了的人自己笑一笑，看不懂的人他也不说。后来有人把这一拈一笑化成了掌法：起手「拈花」时，两指轻轻捻住一线劲，像捻住一瓣刚要落下的花，捻得越轻，掌上那一点柔劲便越绵长，身上也跟着凝出一层「花」；花开到两层，一记「一笑」拍出，柔劲化作一声极轻的噗响，中者不痛，只觉得胸口一闷，像被人把什么堵在嘴边的话一下按了回去；三瓣齐开之时，才是真正的「不立文字」——四掌连出，掌风里一句成形的招式也没有，招招落在对手言语思虑之前，打完了对手才觉出疼来，连叫都叫不出声。";
this.xuanzhu_desc = "来历：忘言心石台上放着一只缺了口的旧陶碗，碗里插着一枝早已干透的花梗，花瓣早落尽了，梗上却还留着一点没褪的淡粉。";
this.query_enable_prop = function (lv) {
    return { unarmed: { gj: Math.round(lv * 4.2), mz: Math.round(lv * 1.9), ds: Math.round(lv * 1.1), bj_per: Math.floor(lv / 74), str: Math.round(lv * 0.35) } };
};
const C = WORLD.COMBAT;
const HUA = "花：每层攻击+3%、闪避+3%、普攻速度+2%，上限3层；「一笑」「不立文字」可将其尽数拈出";
function addHua(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "nianhua", "花", 3, { prop: { gj_per: 3, ds_per: 3, gjsd_per: 2 }, duration: 14000, desc: HUA });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 40) addHua(me, 1);
};
this.pfm = {
    nianhua: {
        name: "拈花",
        distime: 8000, mp: 70, release_time: 260,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N两指虚虚一捻，像从半空捻下一瓣看不见的花，指尖一转，那瓣「花」便贴着$n面门滑过去，柔得不着力，却把$n脸上的血色轻轻掠走一分——「拈花」。</hiz>", target);
            for (let i = 0; i < 2; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.56 + lv / 7200), attack_msg: "" });
            }
            addHua(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "轻拈两掌（每掌约 56% 基础），并使自身凝 1 层【花】。"; }
    },
    yixiao: {
        name: "一笑",
        distime: 16000, mp: 105, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "nianhua");
            if (n < 2) { me.notify("花未开足，这一笑还笑不出来。"); return false; }
            C.take(me, "nianhua");
            me.send_room("<hiz>$N唇角微微一弯，笑意未散，掌已穿过$n身前三寸的护势，轻轻按在$n胸口；按上去时无声无息，$n却觉得胸中一堵，像有一句憋了半辈子的话被人一掌按了回去——「一笑」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + n * 0.32 + lv / 4300), no_parry: true, attack_msg: "" });
            C.heal(me, Math.round(me.max_hp * 0.04 * n));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【花】≥2层：耗尽花，一笑按掌（每层 +32% 威力且无视招架），并回复 4%×层数 气血。"; }
    },
    buli_wenzi: {
        name: "不立文字",
        distime: 28000, mp: 145, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "nianhua");
            if (n < 1) { me.notify("花已落尽，这一掌无处着落。"); return false; }
            C.take(me, "nianhua");
            me.send_room("<hiz>$N闭口不言，双掌却已经动了：一掌、两掌、三掌、四掌，掌掌都落在$n要开口、要抬手、要起念的前一瞬——没有招式，没有名目，连风声都像是被咽了回去；第四掌落定，$n才迟钝地觉出疼——「不立文字」！</hiz>", target);
            for (let i = 0; i < 4; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.5 + n * 0.1 + lv / 7000), no_parry: true, attack_msg: "" });
            }
            if (n >= 3 && target.hp > 0) {
                target.add_status({ id: "seal_pfm", name: "封招", duration: 2000, no_diff: true, override: 2, downside: true, start_msg: "$n张了张嘴，却发不出一点声音；抬手欲招，招式在心头转了一圈，竟像被谁抹去了名字，怎么也想不起来。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【花】≥1层：耗尽花，连出 4 掌（每掌 50% + 每层 10% 威力且无视招架）；层数满 3 时封招目标 2 秒。"; }
    }
};