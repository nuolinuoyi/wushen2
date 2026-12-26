/* 镇鼎剑经（金·剑诀·镇鼎）—— 问鼎台下有九座空鼎，每一座都重得没人抬得动；守鼎人说，抬不动是因为心里没把鼎放对地方。 */
this.inherits(SKILL);
this.id = "zhending_jian_jing";
this.name = "镇鼎剑经";
this.grade = 3;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "问鼎台的石阶两侧立着九座青铜大鼎，鼎身空着，鼎足却陷进石座三寸，谁也搬不动。守鼎人一脉传下一篇《镇鼎剑经》，说这剑法练的不是剑，是「放」——把剑放下。起手「立鼎」时，剑尖朝下，人先学鼎的样子往地上一镇，肩沉、肘坠、气住丹田，整个人沉得像一座空鼎；这一沉之下，身上便生出一层「鼎」气，鼎气一层，剑势便重一分，敌人的兵刃砍上来也先被这沉劲卸去一半。鼎气积到三层，再出「问锋」，把鼎气尽数化进剑锋里，一剑一剑叩问对手最硬的那处，像拿鼎足去撞石座；等鼎气与剑势都稳了，「定鼎」一剑自上而下镇落，剑未至，那股沉势已先把对手钉在原地。守鼎人说，剑练到后来才知道，最重的从来不是剑，是肯把自己放低的那一下。";
this.xuanzhu_desc = "来历：问鼎台九鼎阶的第一座鼎耳上，嵌着半截断剑，剑身已被铜绿吃去大半，剑柄上却还认得出一行极细的字：「先立而后能镇。」";
this.query_enable_prop = function (lv) {
    return { sword: { gj: Math.round(lv * 3.35), mz: Math.round(lv * 1.5), bj_per: Math.floor(lv / 88), fy: Math.round(lv * 1.2), add_bjsh_per: Math.floor(lv / 130) } };
};
const C = WORLD.COMBAT;
const DING = "鼎：剑势往下沉出来的一层沉劲，每层攻击+3%、防御+3%、命中+2%，上限3层；「问锋」「定鼎」可将其尽数化入剑锋";
function addDing(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "zdj_ding", "鼎", 3, { prop: { gj_per: 3, fy_per: 3, mz_per: 2 }, duration: 14000, desc: DING });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 45) addDing(me, 1);
};
this.pfm = {
    liding: {
        name: "立鼎",
        distime: 8000, mp: 50, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N剑尖朝下一沉，肩沉肘坠，整个人像一座空鼎往地上一镇；剑未出，沉势已到，$N自下而上挑出一剑，正挑在$n腕上——「立鼎」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.1 + lv / 4800), attack_msg: "" });
            addDing(me, 1);
            WORLD.XZ.buff(me, "xz_liding_st", "立鼎", 6000, { fy_per: 14 }, "立鼎：鼎足入座，防御+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "先立后挑：造成约 110% 基础伤害并凝 1 层【鼎】；6秒内防御+14%。"; }
    },
    wenfeng: {
        name: "问锋",
        distime: 15000, mp: 95, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "zdj_ding");
            if (n < 1) { me.notify("鼎未立稳，这一剑问不出去。"); return false; }
            C.take(me, "zdj_ding");
            me.send_room("<hic>$N把攒下的" + n + "层鼎气尽数化进剑锋，长剑竖起来照着$n护身最硬的那处一叩再叩，剑剑都像拿鼎足去撞石座——「问锋」！</hic>", target);
            let hits = 2 + n;
            for (let i = 0; i < hits; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.55 + n * 0.13 + lv / 6500), no_dodge: i === hits - 1, attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【鼎】≥1层：耗尽鼎，连叩 2+层数 剑（每剑 55% + 每层 13%，末剑无视闪避）。"; }
    },
    dingding: {
        name: "定鼎",
        distime: 25000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "zdj_ding");
            if (n < 2) { me.notify("鼎气未足两层，这一剑定不住。"); return false; }
            C.take(me, "zdj_ding");
            me.send_room("<hic>$N横剑当胸，人往下一坐，像把整座鼎按进了石座；剑身随之自上而下镇落，剑未到，那股沉势已先压在$n肩上，压得他脚下石板都轻轻一响——「定鼎」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.45 + n * 0.3 + lv / 4100), no_parry: true, attack_msg: "" });
            if (target.hp > 0 && n >= 3) {
                target.add_status({ id: "xz_dingding_busy", name: "镇羽", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被那一剑的沉势压得肩头一塌，一时竟抬不起脚。" });
            }
            WORLD.XZ.buff(me, "xz_dingding_st", "定鼎", 9000, { gj_per: 20, fy_per: 20, diff_sh_per: 10 }, "定鼎：鼎已落座，攻击+20%、防御+20%、减伤+10%");
            C.heal(me, Math.round(me.max_hp * 0.05));
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【鼎】≥2层：耗尽鼎，一剑镇落（约 145% + 每层 30%，无视招架；满三层另令目标忙乱 1.5 秒）；回复 5% 气血，9秒内攻击+20%、防御+20%、减伤+10%。"; }
    }
};