/* 万仞穿云枪（橙·枪诀·穿云）—— 万仞壁顶常年缠着一层云，崖下的人抬头只看见云；直到有人一枪把云捅了个窟窿，才知道云上头还有天。 */
this.inherits(SKILL);
this.id = "wanren_chuanyun_qiang";
this.name = "万仞穿云枪";
this.grade = 5;
this.can_enables = ["staff"];
this.lianxi_level = 1;
this.learn_condition = { skill: { staff: 3400 } };
this.on_learn = function (me) {
    if (!me.query_temp("tupo_ok_5700")) {
        me.notify("<hir>枪谱翻到最后一页，纸上画着一座绝壁，壁顶一层厚云，云上画着一只极小的眼睛。页边一行小字：「五千七百问心未过，云还在头上，抬头也看不见天。」你把枪谱合上，掌心微微发汗。</hir>");
        return false;
    }
    return true;
};
this.desc = "万仞壁的凿壁人里，出过一个不信邪的。别人凿栈道是一阶一阶往上凿，他嫌慢，便抱着一根长枪，从壁脚一路往上捅——捅到半壁，枪尖被石缝卡住，他索性把整根枪拔出来，换了个法子：不找石缝，专找石纹里最细的一线「隙」。那线隙旁人看不见，得仰起头，顺着壁面上云影流动的方向找：云影走到哪里忽然顿一顿，那里便有一线隙。这路枪法便由此而来：一枪「仰止」，枪尖在敌手身上试出那一线隙；再一枪「凿隙」，顺着缝隙一路往里头钻；钻得深了，枪势自然往上走，「凌顶」一枪把攒下的「云」气尽数拔高，人随枪起，越过对手头顶；待隙叠四层、云积两层，最后一枪「破壁」自云上倒插而下——那一枪落处，云开、壁裂、人亦无从躲藏。";
this.xuanzhu_desc = "来历：万仞壁半腰的石纹里嵌着一截断枪尖，枪尖上还缠着几缕化不开的白云气，伸手去碰，指尖先觉一凉，随即那云气便顺着指缝散了。";
this.query_enable_prop = function (lv) {
    return { staff: { gj: Math.round(lv * 5.3), mz: Math.round(lv * 2.3), bj_per: Math.floor(lv / 58), add_bjsh_per: Math.floor(lv / 100), str: Math.round(lv * 0.42), ds: Math.round(lv * 0.7) } };
};
const C = WORLD.COMBAT;
const XI = "隙：石纹里那一线细缝，每层防御-4%、减伤-2%、闪避-3%，上限4层；「凿隙」需2层，「破壁」需3层";
const YUN = "云：枪势拔起带出的云气，每层攻击+4%、命中+2%，上限3层；「凌顶」需2层，「破壁」需2层";
function addXi(target, n) {
    for (let i = 0; i < (n || 1); i++) {
        if (!target || target.hp <= 0) return;
        C.stack(target, "wr_xi", "隙", 4, { prop: { fy_per: -4, diff_sh_per: -2, ds_per: -3 }, desc: XI, duration: 14000 });
    }
}
function addYun(me, n) {
    for (let i = 0; i < (n || 1); i++) {
        C.selfStack(me, "wr_yun", "云", 3, { prop: { gj_per: 4, mz_per: 2 }, duration: 14000, desc: YUN });
    }
}
this.on_attack_over = function (me, target, par, sh) {
    if (!this.is_enable(me) || !target || target.hp <= 0) return;
    if (sh > 0 && par && !par.is_dodge) {
        if (me.random(100) < 42) addXi(target, 1);
        if (me.random(100) < 35) addYun(me, 1);
    }
};
this.pfm = {
    yangzhi: {
        name: "仰止",
        distime: 9000, mp: 85, release_time: 340,
        use: function (me, target, lv) {
            if (!target) return false;
            me.send_room("<hio>$N枪尖朝天一竖，随即斜斜点落，像仰头看了一眼壁顶的云，又像在$n身上试探着寻一线极细的石纹——「仰止」。</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.15 + lv / 4200), attack_msg: "" });
            addXi(target, 1);
            addYun(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "枪尖试隙：造成约 115% 基础伤害，目标叠 1 层【隙】，自身凝 1 层【云】。"; }
    },
    zaoxi: {
        name: "凿隙",
        distime: 18000, mp: 135, release_time: 440,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "wr_xi");
            if (n < 2) { me.notify("石纹未现两层，这一枪钻不进去。"); return false; }
            C.take(target, "wr_xi");
            me.send_room("<hio>$N枪尖一抖，顺着$n身上那" + n + "道细隙一路往里钻，枪势一进再进，枪杆弯成一张弓也不肯停——「凿隙」！</hio>", target);
            for (let i = 0; i < 3; i++) {
                if (target.hp <= 0) break;
                C.hit(me, target, { gj: me.gj * (0.72 + n * 0.15 + lv / 5200), no_parry: i === 2, attack_msg: "" });
            }
            addYun(me, 1);
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【隙】≥2层：耗尽隙，连钻 3 枪（每枪 72% + 每层 15%，末枪无视招架），并凝 1 层【云】。"; }
    },
    lingding: {
        name: "凌顶",
        distime: 24000, mp: 165, release_time: 500,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "wr_yun");
            if (n < 2) { me.notify("云气未足两层，拔不上壁顶。"); return false; }
            C.take(me, "wr_yun");
            me.send_room("<hio>$N把攒下的" + n + "层云气尽数踩在脚底，枪尾往地上一拄，人随枪势拔地而起，越过$n头顶；半空中枪尖倒转，自上而下点落，像壁顶的云忽然低了头——「凌顶」！</hio>", target);
            C.hit(me, target, { gj: me.gj * (1.5 + n * 0.24 + lv / 4200), no_dodge: true, attack_msg: "" });
            WORLD.XZ.buff(me, "xz_lingding_st", "凌顶", 9000, { gj_per: 24, mz_per: 20, gjsd_per: 18 }, "凌顶：人在高处，攻击+24%、命中+20%、普攻速度+18%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【云】≥2层：耗尽云，拔身点落（无视闪避，约 150% + 每层 24%）；9秒内攻击+24%、命中+20%、普攻速度+18%。"; }
    },
    pobi: {
        name: "破壁",
        distime: 33000, mp: 235, release_time: 640,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(target, "wr_xi");
            let k = C.count(me, "wr_yun");
            if (n < 3 || k < 2) { me.notify("隙未三层、云未两层，这一枪还破不开壁。"); return false; }
            C.take(target, "wr_xi");
            C.take(me, "wr_yun");
            me.send_room("<hio>$N拔身而起，整个人隐入壁顶那层厚云；云中忽然亮起一点枪芒，自上而下直贯$n头顶——那一枪过处，云被捅开一个大洞，洞外天光直落，照见$n身上最后一线隙，枪尖正正从那里穿了过去——「破壁」！</hio>", target);
            let base = 2.05 + n * 0.34 + k * 0.22 + lv / 3300;
            C.hit(me, target, { gj: me.gj * base, no_dodge: true, no_parry: true, cirt: function () { return true; }, attack_msg: "" });
            for (let e of WORLD.XZ.enemies(me, 3)) {
                if (e.hp <= 0 || e === target) continue;
                C.hit(me, e, { gj: me.gj * base * 0.55, no_dodge: true, attack_msg: "" });
            }
            WORLD.XZ.buff(me, "xz_pobi_st", "开云", 8000, { gj_per: 22, bj_per: 18, mz_per: 16 }, "开云：枪开云破，攻击+22%、暴击+18%、命中+16%");
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需目标【隙】≥3层且自身【云】≥2层：尽数耗尽，自云顶倒插一枪，必暴、无视闪避与招架（约 205% + 隙每层 34% + 云每层 22%），波及至多 3 名敌人（55% 伤害、无视闪避）；8秒内攻击+22%、暴击+18%、命中+16%。"; }
    }
};