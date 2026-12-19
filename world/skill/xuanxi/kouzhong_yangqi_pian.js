/* 叩钟养气篇（金·玄息·钟韵）—— 钟不敲也响，那是它自己记得被敲过；人不挨打也长气，那是他把每一下都收进了丹田。 */
this.inherits(SKILL);
this.id = "kouzhong_yangqi_pian";
this.name = "叩钟养气篇";
this.grade = 3;
this.can_enables = ["force"];
this.lianxi_level = 1;
this.force_rad = 1.1;
this.desc = "钧天阙的钟磬无人敲，却按着旧谱自己响。有人照着钟声编了一部养气法：挨一下打，便是被叩了一记，气沉丹田时把那声闷响一并收进去，收成一口「钟韵」；钟韵存于胸中，越敲越沉。初时用「叩钟」把韵声送出去，声到之处，内息自回；「养气」是把钟声往回收，伤处便一层层熨平；「晨钟」则是把一晚积下的钟韵尽数撞开，一昼夜的浊气都随这一声散尽。";
this.xuanzhu_desc = "来历：钧天阙九阶梯尽头倒着一口裂了缝的小钟，裂口里塞着一卷被香熏黑的经文，展开来，纸上的字都是跟着钟声排的。";
this.query_enable_prop = function (lv) {
    return { force: { max_mp: Math.round(lv * 10), mp: Math.round(lv * 6), max_hp: Math.round(lv * 26), fy: Math.round(lv * 1.1), diff_sh_per: Math.floor(lv / 85), zj_per: Math.floor(lv / 70) } };
};
const C = WORLD.COMBAT;
const ZHONGYUN = "钟韵：挨打时积攒，每层使「叩钟」威力更高并多回一分内息，上限5层";
this.on_damage = function (me, from, sh) {
    if (sh > 0 && this.is_enable(me)) {
        C.selfStack(me, "zhongyun", "钟韵", 5, { duration: 16000, desc: ZHONGYUN });
    }
    return sh;
};
this.pfm = {
    kouzhong: {
        name: "叩钟",
        distime: 11000, mp: 55, release_time: 350,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "zhongyun");
            if (n < 1) { me.notify("胸中无韵，这一钟叩不响。"); return false; }
            C.take(me, "zhongyun");
            me.send_room("<hiy>$N胸膛一挺，收在丹田里的" + n + "重钟韵顺着气脉撞向手臂，一拳递出，拳面上竟隐隐荡开一圈涟漪——「叩钟」！</hiy>", target);
            C.hit(me, target, { gj: me.gj * (0.9 + n * 0.26 + lv / 4600), attack_msg: "" });
            C.mp(me, me.max_mp * (0.03 + n * 0.02));
            if (target.hp > 0 && n >= 4) {
                target.add_status({ id: "xz_kouzhong_busy", name: "震钟", duration: 1500, is_busy: true, no_diff: true, override: 2, start_msg: "$n被这一声闷响震得耳中嗡嗡作响，一时回不过神。" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【钟韵】≥1层：耗尽钟韵，每层 +26% 威力，并回复 (3% + 每层2%) 内力；层数≥4时震住目标 1.5 秒。"; }
    },
    yangqi: {
        name: "养气",
        distime: 16000, mp: 40, release_time: 300, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N跌坐于地，双手叠在丹田前，呼吸放得极慢极长，像把方才那几声闷响一口一口咽回肚子里——「养气」。</hiy>");
            C.heal(me, me.max_hp * 0.1);
            C.mp(me, me.max_mp * 0.18);
            C.selfStack(me, "zhongyun", "钟韵", 5, { duration: 16000, desc: ZHONGYUN });
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "回复 10% 气血与 18% 内力，并收 1 层【钟韵】。战斗内外皆可用。"; }
    },
    chenzhong: {
        name: "晨钟",
        distime: 30000, mp: 120, release_time: 450, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hiy>$N缓缓起身，一掌拍在自己胸口，把一夜积在胸中的钟韵尽数撞开；那一声闷响不在耳朵里，却在骨头缝里滚了三滚，把一夜浊气尽数震散——「晨钟」。</hiy>");
            me.clear_downside(true);
            WORLD.XZ.buff(me, "xz_chenzhong_st", "晨钟", 12000, { fy_per: 24, diff_sh_per: 16, gj_per: 12 }, "晨钟：防御+24%、减伤+16%、攻击+12%");
            for (let i = 0; i < 2; i++) C.selfStack(me, "zhongyun", "钟韵", 5, { duration: 16000, desc: ZHONGYUN });
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "驱散自身全部负面状态；12秒内防御+24%、减伤+16%、攻击+12%；并收 2 层【钟韵】。战斗内外皆可用。"; }
    }
};