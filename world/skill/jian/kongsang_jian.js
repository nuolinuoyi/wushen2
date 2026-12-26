/* 空桑剑（金·剑诀·空桑）—— 空桑林里每一棵桑树都被雷劈过，劈空了心，反倒站得更直；有人在空每一棵的树心，重新练了一遍剑。 */
this.inherits(SKILL);
this.id = "kongsang_jian";
this.name = "空桑剑";
this.grade = 3;
this.can_enables = ["sword"];
this.lianxi_level = 1;
this.desc = "空桑林受过一场雷，千百棵老桑树被劈得只剩空壳，树心焦黑，树皮却还活着，年年抽新芽。林中有一脉剑客，祖上也是寻常剑客，后来见桑树空心竟不倒也成了材，便悟出一层道理：剑要快，得先把心里那些「非得刺中不可」的念头掏空。于是这套剑法练的便是「空」字：起手「空枝」剑势轻飘飘搭上去，不砍不剁，只把剑尖虚虚点在对手护身处，点出一处「空」；空处一叠，剑身便不再受阻，再出「桑阴」——一剑分出数道影子，影影绰绰罩向对手，像桑影落满地面，分不清哪一道是真的；空积三层，最后一记「三宿」，剑势如老桑三度抽芽，前两剑是虚，第三剑才实，实剑落下时偏偏无声。练剑的人说，空不是没有，是留给最后一剑的地方。";
this.xuanzhu_desc = "来历：空桑林林中一截被雷劈去半边的桑桩，桩心空成一眼井，井里斜插一柄断剑，剑身上缠着半截仍在发芽的嫩枝，绿得不像这林子里该有的颜色。";
this.query_enable_prop = function (lv) {
    return { sword: { gj: Math.round(lv * 3.4), mz: Math.round(lv * 1.7), bj_per: Math.floor(lv / 84), add_bjsh_per: Math.floor(lv / 120), ds: Math.round(lv * 0.8) } };
};
const C = WORLD.COMBAT;
const KONG = "空：剑尖点出的一处空门，每层防御-4%、闪避-3%、命中-2%，上限3层；「桑阴」需2层，「三宿」需3层";
function addKong(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "ks_kong", "空", 3, { prop: { fy_per: -4, ds_per: -3, mz_per: -2 }, desc: KONG, duration: 14000 });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 46) addKong(target, 1);
};
this.pfm = {
    kongzhi: {
        name: "空枝",
        distime: 7500, mp: 55, release_time: 280,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hic>$N长剑轻飘飘递出，不砍不剁，只在$n护身处虚虚一点，剑尖一点即收，像枯枝在风里碰了一碰活物——「空枝」。</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.08 + lv / 4700), attack_msg: "" });
            addKong(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "剑尖虚点：造成约 108% 基础伤害，目标叠 1 层【空】。"; }
    },
    sangyin: {
        name: "桑阴",
        distime: 16000, mp: 95, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "ks_kong");
            if (n < 2) { me.notify("空门未点开两层，这一剑分不出影。"); return false; }
            me.send_room("<hic>$N剑身一抖，一剑分出" + (n + 1) + "道剑影，影影绰绰罩向$n，像整片桑林的树影一齐落了下来，分不清哪一道是真的——「桑阴」！</hic>", target);
            for (let i = 0; i < n + 1; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.62 + n * 0.13 + lv / 6200), no_dodge: i === n, attack_msg: "" });
            }
            addKong(target, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【空】≥2层：连出 1+层数 道剑影（每道 62% + 每层 13%，末剑无视闪避），并再叠 1 层【空】。"; }
    },
    sansu: {
        name: "三宿",
        distime: 25000, mp: 140, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "ks_kong");
            if (n < 3) { me.notify("空未叠满三层，这一剑落不下去。"); return false; }
            C.take(target, "ks_kong");
            me.send_room("<hic>$N收剑入袖，空门洞开；片刻之后剑又递出——第一剑虚，第二剑也虚，$n刚喘得一口气，第三剑已无声落在空处，剑身透背而出，连声响都没有——「三宿」！</hic>", target);
            C.hit(me, target, { gj: me.gj * (1.45 + lv / 4100), attack_msg: "" });
            if (target.hp > 0) {
                C.hit(me, target, { gj: me.gj * (1.55 + lv / 3900), no_parry: true, cirt: function () { return true; }, attack_msg: "" });
                WORLD.XZ.debuff(target, "xz_sansu_debuff", "宿空", 7000, { fy_per: -18, ds_per: -14 }, "宿空：空门被一剑透穿，防御-18%、闪避-14%");
            }
            WORLD.XZ.buff(me, "xz_sansu_st", "三宿", 9000, { gj_per: 22, mz_per: 18, bj_per: 14 }, "三宿：旧枝抽新芽，攻击+22%、命中+18%、暴击+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【空】=3层：耗尽空，二虚一实三剑（首剑约 145%，末剑必暴、无视招架、约 155%）；7秒内目标防御-18%、闪避-14%；9秒内攻击+22%、命中+18%、暴击+14%。"; }
    }
};