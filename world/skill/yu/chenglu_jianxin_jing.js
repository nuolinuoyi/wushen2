/* 承露鉴心经（紫·招架·承露）—— 白露汀的清晨，有人端着一只空碗在苇丛里站一炷香，碗底接了三颗露，心里那点乱也跟着沉了三颗。 */
this.inherits(SKILL);
this.id = "chenglu_jianxin_jing";
this.name = "承露鉴心经";
this.grade = 4;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.desc = "白露汀边有座早废了的露台，石台中央凿着一只浅浅的石盏，盏底凿着七个极细的小孔，孔下连着一条暗槽。守台的老道姑说，这盏叫「承露盏」，天不亮就把盏口朝天搁着，一夜只接得住七滴露；露满了，多一滴也会从孔里渗走，留不住，也不必留。她以盏喻心：旁人一剑劈来，心里先慌了，慌则乱，乱则漏，漏光了便什么也接不住；若心是盏，来一剑接一剑，只留该留的那一点，多一分也不贪。这路招架便由此而来：每架开对手一击，盏里便多一层「露」；露到两层，剑势反手一送，「承露」——把接在剑上的力顺着来势送回去，让对手尝尝自己的力道；露积三层，再出「鉴心」，一剑竖在胸前，剑身映着来人的脸，也映着你自己的脸，看清了那一瞬，满盏露尽数化作一层清光护住心脉，伤处也跟着回暖。";
this.xuanzhu_desc = "来历：白露汀废露台的石盏里积着半盏清水，清水上浮着三片芦叶，叶叶朝上；石盏内壁刻着两个极小的字：「留住」。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 2.6), fy: Math.round(lv * 1.8), fy_per: Math.floor(lv / 88), zj_per: Math.floor(lv / 70), diff_sh_per: Math.floor(lv / 110), max_hp: Math.round(lv * 20) } };
};
const C = WORLD.COMBAT;
const LU = "露：招架时接在剑上的一层清露，每层防御+3%、招架+3%、减伤+2%，上限3层；「承露」「鉴心」可将其化出";
function addLu(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "cl_lu", "露", 3, { prop: { fy_per: 3, zj_per: 3, diff_sh_per: 2 }, duration: 15000, desc: LU });
    }
}
this.on_parry_over = function (me, attacker, par) {
    if (!par || !par.is_parry || !this.is_enable(me)) return;
    if (me.random(100) < 55) addLu(me, 1);
};
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge && me.random(100) < 32) addLu(me, 1);
};
this.pfm = {
    chenglu: {
        name: "承露",
        distime: 9000, mp: 70, release_time: 320,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "cl_lu");
            if (n < 1) { me.notify("盏中无露，这一剑送不回去。"); return false; }
            C.take(me, "cl_lu");
            me.send_room("<hiz>$N剑脊横在胸前，把盏里接下的" + n + "层清露顺着来势一送，剑身不重，力道却沉，像把对手刚使出的劲原封不动还了回去——「承露」。</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.2 + n * 0.26 + lv / 4500), attack_msg: "" });
            WORLD.XZ.buff(me, "xz_chenglu_st", "承露", 7000, { fy_per: 16, zj_per: 14 }, "承露：露在剑上，防御+16%、招架+14%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【露】≥1层：耗尽露，借力送剑（约 120% + 每层 26%）；7秒内防御+16%、招架+14%。"; }
    },
    jianxin: {
        name: "鉴心",
        distime: 17000, mp: 100, release_time: 400,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "cl_lu");
            if (n < 2) { me.notify("露未积足两层，这面心镜照不清。"); return false; }
            C.take(me, "cl_lu");
            me.send_room("<hiz>$N把剑竖直立在面前，剑身映出$n的脸，也映出$N自己的脸；两张脸在剑光里一对，$N心里那点乱忽然沉了下去，剑锋一转，顺着$n的破绽反削回去——「鉴心」！</hiz>", target);
            C.hit(me, target, { gj: me.gj * (1.45 + n * 0.3 + lv / 4100), no_parry: true, attack_msg: "" });
            WORLD.XZ.buff(me, "xz_jianxin_st", "鉴心", 9000, { gj_per: 18, fy_per: 22, zj_per: 18 }, "鉴心：心如明盏，攻击+18%、防御+22%、招架+18%");
            if (target.hp > 0 && n >= 3) {
                WORLD.XZ.debuff(target, "xz_jianxin_debuff", "心怯", 7000, { mz_per: -14, ds_per: -12 }, "心怯：被镜中那张脸照得心口一乱，命中-14%、闪避-12%");
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【露】≥2层：耗尽露，鉴心反削（无视招架，约 145% + 每层 30%）；9秒内攻击+18%、防御+22%、招架+18%；满三层另令目标 7 秒内命中-14%、闪避-12%。"; }
    },
    shouxin: {
        name: "守盏",
        distime: 26000, mp: 130, release_time: 460, use_type: 2,
        use: function (me, target, lv) {
            let n = C.count(me, "cl_lu");
            if (n < 2) { me.notify("露未足两层，守不住这只盏。"); return false; }
            let had = C.take(me, "cl_lu");
            me.send_room("<hiz>$N双手捧剑，剑身当盏，盏里" + n + "层清露微微晃着，一滴不漏；周身散出一圈极淡的清光，旧伤在清光里一寸寸熨平——「守盏」。</hiz>");
            WORLD.XZ.buff(me, "xz_shouxin_st", "守露", 11000, { fy_per: 28, diff_sh_per: 16, zj_per: 20 }, "守露：盏在人在，防御+28%、减伤+16%、招架+20%");
            C.heal(me, Math.round(me.max_hp * (0.08 + n * 0.035)));
            C.mp(me, me.max_mp * (0.1 + n * 0.03));
            WORLD.XZ.buff(me, "xz_shouzhan_ref", "盏影", 9000, { gj_per: 14 }, "盏影：清露映剑，攻击+14%");
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【露】≥2层：耗尽露，以剑为盏守心（回复 (8% + 每层 3.5%) 气血与 (10% + 每层 3%) 内力）；11秒内防御+28%、减伤+16%、招架+20%、攻击+14%。"; }
    }
};