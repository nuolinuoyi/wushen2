/*
 * 玄枢盘：武道构筑盘（v0.8）
 * 十一武枢各有枢印，以悟道点铭刻，入天/地/人三槽；本命共鸣（该武枢正启用）基础翻倍，
 * 相邻同系触发同系共鸣，三槽兵/气/体各一触发「三才和鸣」。
 * 所有加成在 CHARACTER.prototype.query_prop（world/extends/game.js）中并入。
 */
(function () {
    const HUBS = {
        force: { name: "玄息印", hub: "force", cls: "qi", desc: "气贯周身，息长命厚。", base: { hp_per: 2, diff_sh_per: 1 } },
        parry: { name: "格御印", hub: "parry", cls: "qi", desc: "以守为攻，卸力归己。", base: { fy_per: 2, zj_per: 2 } },
        dodge: { name: "遁身印", hub: "dodge", cls: "qi", desc: "身随风转，不着痕迹。", base: { ds_per: 3, mz_per: 1 } },
        unarmed: { name: "拳掌印", hub: "unarmed", cls: "ti", desc: "寸劲入骨，一击见真。", base: { gj_per: 2, bj_per: 2 } },
        bite: { name: "噬诀印", hub: "bite", cls: "ti", desc: "以齿为兵，血口夺命。", base: { gj_per: 3, ds_per: 1 } },
        sword: { name: "剑诀印", hub: "sword", cls: "bing", desc: "一线寒光，直取要害。", base: { gj_per: 3, mz_per: 1 } },
        blade: { name: "刀法印", hub: "blade", cls: "bing", desc: "刀走偏锋，重在一塌。", base: { gj_per: 3, bj_per: 2 } },
        staff: { name: "枪诀印", hub: "staff", cls: "bing", desc: "一枪锁喉，进退皆准。", base: { gj_per: 3, mz_per: 2 } },
        club: { name: "棍法印", hub: "club", cls: "bing", desc: "棍扫一片，力大势沉。", base: { gj_per: 2, hp_per: 2 } },
        whip: { name: "索法印", hub: "whip", cls: "bing", desc: "软索无骨，缠云锁影。", base: { mz_per: 2, gjsd_per: 2 } },
        throwing: { name: "器诀印", hub: "throwing", cls: "bing", desc: "摘叶飞花，信手伤人。", base: { gj_per: 2, gjsd_per: 2 } }
    };
    const CLS_NAME = { bing: "兵", qi: "气", ti: "体" };
    // 槽位：等级门槛（100 / 2000 / 4000）
    const SLOTS = [
        { i: 1, name: "天枢位", need: 100 },
        { i: 2, name: "地枢位", need: 2000 },
        { i: 3, name: "人枢位", need: 4000 }
    ];
    // 同系共鸣（相邻两位，天-地、地-人各算一次）
    const SYNC = {
        bing: { name: "兵鸣", prop: { gj_per: 6, bj_per: 3 }, desc: "兵系二印相邻：攻+6%、暴+3%" },
        qi: { name: "气鸣", prop: { fy_per: 5, hp_per: 3, diff_sh_per: 2 }, desc: "气系二印相邻：防+5%、气血+3%、减伤+2%" },
        ti: { name: "体鸣", prop: { gj_per: 4, bj_per: 2, ds_per: 2 }, desc: "体系二印相邻：攻+4%、暴+2%、闪+2%" }
    };
    const TRIPLE = { name: "三才和鸣", prop: { gj_per: 4, fy_per: 4, hp_per: 4, bj_per: 4, mz_per: 4 }, desc: "兵/气/体各据一位：攻防气血暴命各+4%" };
    const PROP_NAME = {
        gj_per: "伤害", bj_per: "暴击", mz_per: "命中", ds_per: "闪避", fy_per: "防御", hp_per: "气血", zj_per: "招架",
        diff_sh_per: "减伤", gjsd_per: "攻速", add_bjsh_per: "暴伤", pfm_per: "绝招"
    };

    const G = WORLD.GOUJI = {
        HUBS, SLOTS, SYNC, TRIPLE, CLS_NAME, PROP_NAME,
        KEY_MARK: (hub) => "gj_mark_" + hub,
        KEY_SLOT: (i) => "gj_slot" + i,
        // 该武枢是否正被启用（本命共鸣条件）
        isNative(me, hub) {
            return !!(me.skills && me.skills[hub] && me.skills[hub].enable_skill);
        },
        isMarked(me, hub) { return me.query_temp("gj_mark_" + hub, 0) > 0; },
        slotOf(me, i) {
            const hub = me.query_temp("gj_slot" + i, "");
            return (hub && HUBS[hub]) ? hub : null;
        },
        // 盘面：{ hub, slot, marked, native }
        seals(me) {
            const out = [];
            for (let i = 0; i < SLOTS.length; i++) {
                const hub = G.slotOf(me, SLOTS[i].i);
                if (hub) out.push({ slot: SLOTS[i].i, name: SLOTS[i].name, hub, seal: HUBS[hub], native: G.isNative(me, hub) });
            }
            return out;
        },
        // 共鸣列表（只读 temp，不调 query_prop）
        synergies(me) {
            const arr = [G.slotOf(me, 1), G.slotOf(me, 2), G.slotOf(me, 3)];
            const list = [];
            const pair = (a, b, label) => {
                if (!a || !b) return;
                const ca = HUBS[a].cls, cb = HUBS[b].cls;
                if (ca !== cb) return;
                const s = SYNC[ca];
                list.push({ name: s.name, where: label, desc: s.desc, prop: s.prop });
            };
            pair(arr[0], arr[1], "天·地");
            pair(arr[1], arr[2], "地·人");
            if (arr[0] && arr[1] && arr[2]) {
                const cls = [HUBS[arr[0]].cls, HUBS[arr[1]].cls, HUBS[arr[2]].cls].sort().join(",");
                if (cls === "bing,qi,ti") list.push({ name: TRIPLE.name, where: "天·地·人", desc: TRIPLE.desc, prop: TRIPLE.prop });
            }
            return list;
        },
        // 合计加成 { propKey: value }
        totalProps(me) {
            const res = {};
            const add = (src, mul) => {
                for (const k in src) res[k] = (res[k] || 0) + src[k] * (mul || 1);
            };
            for (const s of G.seals(me)) add(s.seal.base, s.native ? 2 : 1);
            for (const s of G.synergies(me)) add(s.prop, 1);
            return res;
        },
        // query_prop 钩子：取单键数值（只读 temp 与 skills，不会递归）
        propOf(me, key) {
            return G.totalProps(me)[key] || 0;
        }
    };
})();