/* 叩关守夜诀（蓝·格御·更漏）—— 关门一闭，更夫便不再问今夜几时，只问自己撑不撑得到天亮。 */
this.inherits(SKILL);
this.id = "kouguan_shouye_jue";
this.name = "叩关守夜诀";
this.grade = 2;
this.can_enables = ["parry"];
this.lianxi_level = 1;
this.desc = "昆吾山脚的旧关隘早没人守了，关门却夜夜自己合上，门后传来更夫敲梆子的声响。山民中流传一门守夜的功夫：来招拍在臂上，不急着还手，先替自己记下一重「更漏」——一更、两更、三更；漏数攒得越足，那一记「叩关」便越像天亮时最后一声梆子，叩得来人只觉关门外站了一夜，浑身提不起劲来。";
this.xuanzhu_desc = "来历：旧关门内壁刻满了一道一道的刻痕，数不清多少道；最上面几道刻得格外深，像是用手硬生生抠出来的。";
this.query_enable_prop = function (lv) {
    return { parry: { zj: Math.round(lv * 1.25), fy: Math.round(lv * 1.05), max_hp: Math.round(lv * 8), diff_sh_per: Math.floor(lv / 110) } };
};
const C = WORLD.COMBAT;
const GENGLU = "更漏：每层使「叩关」威力提升，上限3层";
this.on_parry_over = function (me, attacker, par) {
    if (!par || !par.is_parry || !this.is_enable(me)) return;
    if (me.random(100) < 50) {
        C.selfStack(me, "genglou", "更漏", 3, { duration: 14000, desc: GENGLU });
    }
};
this.pfm = {
    shouye: {
        name: "守夜",
        distime: 11000, mp: 30, release_time: 250, use_type: 2,
        use: function (me, target, lv) {
            me.send_room("<hic>$N把背往身后一靠，双肘收紧，像是替谁挡在了一扇关门前；气息沉下去，连呼吸都压得又轻又匀——「守夜」。</hic>");
            WORLD.XZ.buff(me, "xz_shouye_st", "守夜", 8000, { fy_per: 18, zj_per: 16, diff_sh_per: 10 }, "守夜：防御+18%、招架+16%、减伤+10%");
            C.heal(me, Math.round(me.max_hp * 0.05));
            C.selfStack(me, "genglou", "更漏", 3, { duration: 14000, desc: GENGLU });
            if (target) me.end_attack(target);
        },
        query_desc: function (me, lv) { return "8秒内防御+18%、招架+16%、减伤+10%，回复 5% 气血，并记下 1 重【更漏】。战斗内外皆可用。"; }
    },
    kouguan: {
        name: "叩关",
        distime: 14000, mp: 45, release_time: 300,
        use: function (me, target, lv) {
            if (!target) return false;
            let n = C.count(me, "genglou");
            if (n < 1) { me.notify("更漏未记，这声梆子敲不响。"); return false; }
            C.take(me, "genglou");
            me.send_room("<hic>$N一直收着的双肘骤然向前一震，闷响像更夫敲在关门上的最后一声梆子——「叩关」，$n被震得连退半步。</hic>", target);
            C.hit(me, target, { gj: me.gj * (0.85 + n * 0.3 + lv / 5000), attack_msg: "" });
            if (target.hp > 0 && n >= 2) {
                target.add_status({ id: "seal_pfm", name: "封招", duration: 2000, no_diff: true, override: 2, downside: true, start_msg: "$n被这一记叩得中气一散，绝招竟一时提不起来！" });
            }
            me.end_attack(target);
        },
        query_desc: function (me, lv) { return "需【更漏】≥1层：耗尽更漏，每层 +30% 威力；层数≥2时封住目标绝招 2 秒。"; }
    }
};