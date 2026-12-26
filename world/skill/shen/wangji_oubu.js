/* 忘机鸥步（紫·身法·忘机）—— 忘机渚的鸥鸟不怕人，不是胆子大，是它们压根没把人放在心上。 */
this.inherits(SKILL);
this.id = "wangji_oubu";
this.name = "忘机鸥步";
this.grade = 4;
this.can_enables = ["dodge"];
this.lianxi_level = 1;
this.desc = "忘机渚是水心一片沙洲，芦苇长得比人高，沙洲上落满了白鸥。洲头有个撑船的老翁，每日只做一件事：坐在船尾看鸥。他说人一靠近，鸥就飞，不是鸥怕人，是人身上带着「机心」——想捉它、想喂它、想让它停在自己肩上，念头一起，鸥就觉出来了。老翁后来教人走路，先教人把念头放下：不想打，不想躲，只当自己也是沙洲上的一块石头、一截枯苇，脚步跟着鸥起鸥落，一起一伏，不知不觉便滑出去老远。这路步法练到后来，身子轻得像一片落在水上的鸥羽，心里却始终空落落的——空不是没有，是装得下，也放得下。待攒下三层「忘」，人便真如一只忘机之鸥，对手招式递来，眼里看不见杀意，只看见一阵风；风过处，人已在风后头了。";
this.xuanzhu_desc = "来历：忘机渚沙头有一块被鸥鸟站得发白的石头，石面上全是细细的爪印，密密麻麻，却一个也不重叠，像是每只鸥都只肯站一次。";
this.query_enable_prop = function (lv) {
    return { dodge: { ds: Math.round(lv * 2.8), mz: Math.round(lv * 1.2), dex: Math.round(lv * 0.45), gjsd_per: Math.floor(lv / 100), bj_per: Math.floor(lv / 85) } };
};
const C = WORLD.COMBAT;
const WANG = "忘：心里放下的那点机心，每层躲闪+4%、普攻速度+4%、减伤+2%，上限3层；「忘机」「不惊」可将其尽数放下";
function addWang(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wj_wang", "忘", 3, { prop: { ds_per: 4, gjsd_per: 4, diff_sh_per: 2 }, duration: 14000, desc: WANG });
    }
}
this.on_dodge_over = function (me, attacker, par) {
    if (!par || !par.is_dodge || !this.is_enable(me)) return;
    if (me.random(100) < 55) addWang(me, 1);
};
this.pfm = {
    oumeng: {
        name: "鸥盟",
        distime: 8000, mp: 65, release_time: 280,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hiz>$N脚步一错，肩头微沉，像一只白鸥贴着水面低低掠过，翅尖在$n眼前一晃，人已到了他侧后，一掌轻轻按在他背心——「鸥盟」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.0 + lv / 4600), attack_msg: "" });
            addWang(me, 1);
            WORLD.XZ.buff(me, "xz_oumeng_st", "鸥盟", 6000, { ds_per: 15, mz_per: 10 }, "鸥盟：身轻如鸥，躲闪+15%、命中+10%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "贴水一掠：造成约 100% 基础伤害并凝 1 层【忘】；6秒内躲闪+15%、命中+10%。"; }
    },
    wangji: {
        name: "忘机",
        distime: 18000, mp: 110, release_time: 380,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "wj_wang");
            if (n < 2) { me.notify("心里还挂着事，忘不掉这一机。"); return false; }
            C.take(me, "wj_wang");
            me.send_room("<hiz>$N长长吐出一口气，把心里攒着的" + n + "点机心尽数放下；这一放，人忽然变得极轻，像一片落在洲头的鸥羽，风往哪吹，人就往哪去，$n的招式递过来，竟像递进了水里——「忘机」！</hiz>", target);
            WORLD.XZ.buff(me, "xz_wangji_st", "忘机", 9000, { ds_per: 34, diff_sh_per: 16, gjsd_per: 20 }, "忘机：心如沙洲，鸥鸟自落，躲闪+34%、减伤+16%、普攻速度+20%");
            for (let i = 0; i < 2 + n; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.68 + n * 0.1 + lv / 5600), attack_msg: "" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【忘】≥2层：耗尽忘，9秒内躲闪+34%、减伤+16%、普攻速度+20%，并连击 2+层数 次（每次 68% + 每层 10%）。"; }
    },
    bujing: {
        name: "不惊",
        distime: 26000, mp: 140, release_time: 460,
        use: function (me, target, lv) {
            me.send_room("<hiz>$N忽然停住了。身后杀意如浪，$N却回过头来，像听见一声鸥鸣似的，轻轻笑了一下——浪到身前三尺自己散了，缠身的伤病也随着那一笑松开了——「不惊」。</hiz>", target);
            me.clear_downside(true);
            C.heal(me, Math.round(me.max_hp * 0.09 + lv * 10));
            addWang(me, 1);
            WORLD.XZ.buff(me, "xz_bujing_st", "不惊", 8000, { ds_per: 24, diff_sh_per: 16, diff_downside_per: 50 }, "不惊：鸥鹭不惊，躲闪+24%、减伤+16%、负面抵抗+50%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "驱散自身全部负面状态，回复约 9% 气血并凝 1 层【忘】；8秒内躲闪+24%、减伤+16%、负面抵抗+50%。"; }
    }
};