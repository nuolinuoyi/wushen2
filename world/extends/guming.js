/*
 * 骨铭（v1.4）：装备词条——铭槽 / 洗骨 / 定铭 / 铭意共鸣。
 *
 * 铸器的人收锤之前，常在器身看不见的地方留一句话：或是牢骚，或是一句口诀，
 * 或是淬火时想起的某个人。这句话不显于外，却跟着器物一辈子，修士叫它「骨铭」。
 *
 *   铭槽  slots(obj) = SLOT[grade] + (level >= 6 ? 1 : 0)，至多 4 槽；绿品不承铭
 *   洗骨  guming xi <装备> [锁槽…]      重刻未锁的槽，耗玄晶 BASE[grade] × (1 + 锁槽数)
 *   定铭  guming ding <装备> <槽号> <词条>  指定一槽刻成指定词条，耗玄晶 BASE[grade] × 5
 *   共鸣  同一件上同脉 2 / 3 / 4 条 → 该脉每条 ×1.2 / 1.5 / 1.8
 *
 * 生效方式：只加已有的百分比属性键，在 CHARACTER.prototype.query_prop 尾部并入
 * （在悟道点与玄枢盘之后），走 recount 既有公式——不造新乘区、不进战斗钩子。
 * 存档只占 obj.temp.gm 一个字符串："pofeng,jianxi,-,cuijian"（"-" 为空槽）。
 */
(function () {
    const G = WORLD.GUMING = {};

    G.CLS = { gong: "攻脉", shou: "守脉", xing: "行脉" };
    G.CLS_ORDER = ["gong", "shou", "xing"];

    G.MIN_GRADE = 2;          // 蓝品起可承铭
    G.SLOT = { 1: 0, 2: 1, 3: 1, 4: 2, 5: 2, 6: 3 };
    G.REFINE_LV = 6;          // 精炼满一半（6）再 +1 槽
    G.MAX_SLOT = 4;
    G.LOCK_MAX = 3;           // 一次至多锁 3 槽
    G.BASE = { 2: 80, 3: 200, 4: 400, 5: 800, 6: 1500 };   // 洗骨底价（玄晶，按品阶）
    G.DING_MUL = 5;           // 定铭 = 底价 × 5
    G.MUL = { 2: 1.2, 3: 1.5, 4: 1.8 };                    // 铭意共鸣（同脉条数 → 系数）
    G.EMPTY = "-";

    /* 属性键 → 显示名（全部是 engine 里真有消费者的键） */
    G.KEY_NAME = {
        gj_per: "攻击", bj_per: "暴击", add_bjsh_per: "暴击伤害", diff_fy_per: "忽视防御",
        gjsd_per: "攻速", add_sh_per: "最终伤害", mz_per: "命中",
        releasetime_per: "绝招出手", distime_per: "绝招回气",
        fy_per: "防御", diff_sh_per: "伤害减免", ds_per: "闪避", hp_per: "气血", zj_per: "招架",
        diff_bj: "暴击抵抗", recover_per: "疗伤效果", diff_downside_per: "负面抵抗", diff_busy_per: "忙乱",
        expend_mp_per: "内力消耗", study_per: "学习效率", dazuo_per: "打坐效率", lianxi_per: "练习效率", exp_per: "修为获取"
    };
    /* 这些键是「减」的方向：显示成 −X% */
    G.KEY_MINUS = { releasetime_per: 1, distime_per: 1, expend_mp_per: 1, diff_downside_per: 1, diff_busy_per: 1 };

    /* ------------------------------------------------------------------ *
     *  词条池：23 条，三脉（攻 9 / 守 9 / 行 5）
     *  vals 五档：蓝 / 金 / 紫 / 橙 / 红（grade 2..6）
     * ------------------------------------------------------------------ */
    G.AFFIX = [
        /* —— 攻脉 —— */
        { id: "pofeng", name: "破锋", cls: "gong", key: "gj_per", vals: [4, 6, 9, 12, 16],
            line: "铸剑的人临收手，在剑脊上多留了一锤：这一锤不为形，只为让刃口再薄一分。" },
        { id: "jianxi", name: "见隙", cls: "gong", key: "bj_per", vals: [3, 4, 6, 8, 10],
            line: "老镖师闭着眼也知道人身上哪儿软：肩井与肋下那一线，永远比别处慢半拍。" },
        { id: "cuijian", name: "摧坚", cls: "gong", key: "add_bjsh_per", vals: [6, 9, 13, 18, 24],
            line: "打桩打到第三年，石匠把锤柄换细了一号——细柄落下去，碎石的声音比从前更脆。" },
        { id: "guanjia", name: "贯甲", cls: "gong", key: "diff_fy_per", vals: [3, 5, 7, 9, 12],
            line: "披甲的怕的不是重刃，是那种能贴着甲缝钻进去的细锋。" },
        { id: "zhuifeng", name: "追风", cls: "gong", key: "gjsd_per", vals: [2, 3, 4, 6, 8],
            line: "风从袖口过的时候，脚步正好落在它后面半步——这一步，是从小追着跑出来的。" },
        { id: "duoshi", name: "夺势", cls: "gong", key: "add_sh_per", vals: [2, 3, 4, 5, 7],
            line: "一鼓作气，再而衰。铭里刻的是「一鼓」二字，一念都不容缓。" },
        { id: "chuanyang", name: "穿杨", cls: "gong", key: "mz_per", vals: [4, 6, 9, 12, 16],
            line: "百步之外的那片柳叶，蒙着眼也能挑中它的中脉——手稳的人，心先稳。" },
        { id: "chenfeng", name: "沉锋", cls: "gong", key: "releasetime_per", vals: [2, 3, 5, 6, 8],
            line: "刀要慢半息才举得起来，可举起来的时候，对面已经退不得了。" },
        { id: "cuifeng", name: "催锋", cls: "gong", key: "distime_per", vals: [3, 4, 6, 8, 11],
            line: "招用过就散了，偏有这么一路功夫，能把散掉的劲气再攒回来。" },
        /* —— 守脉 —— */
        { id: "guyuan", name: "固垣", cls: "shou", key: "fy_per", vals: [4, 6, 9, 12, 16],
            line: "守城的人有一段旧墙，砖缝里灌过铁水，怎么凿都不掉渣。" },
        { id: "xiejia", name: "卸甲", cls: "shou", key: "diff_sh_per", vals: [2, 3, 4, 6, 8],
            line: "不硬接，只把来势偏开半拳——十成力道卸去三成，剩下的自然卸得干净。" },
        { id: "cangzhuo", name: "藏拙", cls: "shou", key: "ds_per", vals: [4, 6, 9, 12, 16],
            line: "会躲的人从不往空处躲，只往对手以为你不会站的地方站。" },
        { id: "heqi", name: "和气", cls: "shou", key: "hp_per", vals: [3, 5, 7, 10, 13],
            line: "医者说，人身上那口气不散，皮肉上的口子就不算事。" },
        { id: "wenzhuang", name: "稳桩", cls: "shou", key: "zj_per", vals: [4, 6, 9, 12, 16],
            line: "桩功扎到极处，一拳打上去，像是打在一棵百年的老槐树上。" },
        { id: "dingxin", name: "定心", cls: "shou", key: "diff_bj", vals: [2, 3, 4, 6, 8],
            line: "要命的那一下，往往来自身后。心里早有预备，杀招就落了空。" },
        { id: "yangyuan", name: "养元", cls: "shou", key: "recover_per", vals: [5, 8, 12, 16, 22],
            line: "伤口自己会合，只要那口气还留着——留气比止血更难。" },
        { id: "chenghuai", name: "澄怀", cls: "shou", key: "diff_downside_per", vals: [4, 6, 9, 12, 16],
            line: "心里没有杂念，别人下在身上的毒与乱，也便缠不住那么久。" },
        { id: "buluan", name: "不乱", cls: "shou", key: "diff_busy_per", vals: [4, 6, 9, 12, 16],
            line: "忙中出错，错在手脚不听使唤。心不乱的人，手也慢不了半分。" },
        /* —— 行脉 —— */
        { id: "shengli", name: "省力", cls: "xing", key: "expend_mp_per", vals: [4, 6, 8, 11, 15],
            line: "使十分力，留三分在丹田——留得住的人，招式用得更久。" },
        { id: "mingxin", name: "明心", cls: "xing", key: "study_per", vals: [4, 6, 9, 12, 16],
            line: "翻书不必翻得快，翻一页懂一页，一年的功夫抵别人三年。" },
        { id: "jingzuo", name: "静坐", cls: "xing", key: "dazuo_per", vals: [4, 6, 9, 12, 16],
            line: "打坐不是坐着，是把散在四肢百骸的气一点一点收回来。" },
        { id: "shushou", name: "熟手", cls: "xing", key: "lianxi_per", vals: [4, 6, 9, 12, 16],
            line: "招式练到不必想，手自己就知道下一招往哪儿落，一天下来不出半分多余。" },
        { id: "jiwei", name: "积微", cls: "xing", key: "exp_per", vals: [2, 3, 4, 5, 7],
            line: "修行没有捷径，只有把每天多出来的那一分一点一点攒起来。" }
    ];

    G.BY_ID = {};
    for (var _i = 0; _i < G.AFFIX.length; _i++) G.BY_ID[G.AFFIX[_i].id] = G.AFFIX[_i];

    /* ------------------------------------------------------------------ *
     *  基础换算
     * ------------------------------------------------------------------ */
    G.canHold = function (obj) {
        return !!(obj && obj.is_equipment && obj.grade >= G.MIN_GRADE && !obj.no_jinglian && !obj.no_guming);
    };

    /* 承不住铭时的那一句理（洗骨 / 定铭共用） */
    G.noSlotMsg = function (obj) {
        if (!obj || !obj.is_equipment) return "「" + (obj ? obj.name : "") + "」不是装备，刻不上骨铭。";
        if (obj.grade < G.MIN_GRADE) return "绿品凡器骨头太软，承不住一句铭——蓝品及以上方可。";
        return "这件器物不承骨铭。";
    };

    G.slots = function (obj) {
        if (!G.canHold(obj)) return 0;
        var n = G.SLOT[obj.grade] || 0;
        if ((obj.level || 0) >= G.REFINE_LV) n++;
        if (n > G.MAX_SLOT) n = G.MAX_SLOT;
        return n;
    };

    G.val = function (affix, grade) {
        var i = Math.floor(grade) - 2;
        if (i < 0) i = 0;
        if (i > 4) i = 4;
        return affix.vals[i];
    };

    /* 存着的 temp.gm → 长度恰为 slots(obj) 的词条数组（空槽为 null） */
    G.list = function (obj) {
        var n = G.slots(obj);
        var out = [];
        if (!n) return out;
        var raw = (obj.temp && typeof obj.temp.gm === "string") ? obj.temp.gm.split(",") : [];
        for (var i = 0; i < n; i++) {
            var a = G.BY_ID[raw[i]];
            out.push(a || null);
        }
        return out;
    };

    G.ids = function (obj) {
        var arr = G.list(obj), out = [];
        for (var i = 0; i < arr.length; i++) out.push(arr[i] ? arr[i].id : G.EMPTY);
        return out;
    };

    G.write = function (obj, ids) {
        if (!obj.temp) obj.temp = {};
        obj.temp.gm = ids.join(",");
        obj._gmCache = null;
        obj._gmStamp = null;
        obj.json = null;
    };

    /* 同脉条数 → { cls: n } */
    G.clsCount = function (arr) {
        var cnt = {};
        for (var i = 0; i < arr.length; i++) if (arr[i]) cnt[arr[i].cls] = (cnt[arr[i].cls] || 0) + 1;
        return cnt;
    };

    G.mulFor = function (cls, cnt) { return G.MUL[cnt[cls]] || 1; };

    /* 某件装备的骨铭合计属性 { key: value }（带缓存，按 槽数|品阶|temp.gm 三个字段过期） */
    G.propsOf = function (obj) {
        if (!obj || !obj.temp || !obj.temp.gm) return null;
        var slots = G.slots(obj);
        if (!slots) return null;
        var stamp = slots + "|" + obj.grade + "|" + obj.temp.gm;
        if (obj._gmStamp === stamp && obj._gmCache) return obj._gmCache;
        var arr = G.list(obj);
        var cnt = G.clsCount(arr);
        var out = {};
        for (var i = 0; i < arr.length; i++) {
            var a = arr[i];
            if (!a) continue;
            var v = Math.round(G.val(a, obj.grade) * G.mulFor(a.cls, cnt));
            if (v) out[a.key] = (out[a.key] || 0) + v;
        }
        obj._gmCache = out;
        obj._gmStamp = stamp;
        return out;
    };

    G.effectText = function (affix, grade, mul) {
        var v = Math.round(G.val(affix, grade) * (mul || 1));
        return (G.KEY_NAME[affix.key] || affix.key) + (G.KEY_MINUS[affix.key] ? " −" : " +") + v + "%";
    };

    G.find = function (key) {
        if (!key) return null;
        var k = String(key).trim();
        if (!k) return null;
        if (G.BY_ID[k]) return G.BY_ID[k];
        var i;
        for (i = 0; i < G.AFFIX.length; i++) if (G.AFFIX[i].name === k) return G.AFFIX[i];
        for (i = 0; i < G.AFFIX.length; i++) if (G.AFFIX[i].name.indexOf(k) >= 0) return G.AFFIX[i];
        return null;
    };

    G.randomAffix = function (used) {
        var pool = [];
        for (var i = 0; i < G.AFFIX.length; i++) if (used.indexOf(G.AFFIX[i].id) < 0) pool.push(G.AFFIX[i]);
        if (!pool.length) return null;
        return pool[Math.floor(Math.random() * pool.length)];
    };

    G.cost = function (obj, locks) { return (G.BASE[obj.grade] || 0) * (1 + (locks || 0)); };
    G.dingCost = function (obj) { return (G.BASE[obj.grade] || 0) * G.DING_MUL; };

    function cnt(me, path) {
        var o = me.find_obj_bypath(path);
        return (o && o.count) || 0;
    }
    function take(me, path, n) {
        var o = me.find_obj_bypath(path);
        if (o && n) me.remove_obj(o, n);
    }
    function equipped(me, obj) {
        if (!me.equipment) return false;
        for (var i = 0; i < me.equipment.length; i++) if (me.equipment[i] === obj) return true;
        return false;
    }

    G.SLOT_WORD = ["一", "二", "三", "四"];

    /* 一行词条（带槽位号与当前共鸣后的实数） */
    G.line = function (obj, i) {
        var arr = G.list(obj);
        var slotWord = "槽" + G.SLOT_WORD[i];
        var a = arr[i];
        if (!a) return "<wht>　" + slotWord + "　未刻</wht>";
        var cnt2 = G.clsCount(arr);
        var mul = G.mulFor(a.cls, cnt2);
        var extra = mul > 1 ? ("　<hiy>（共鸣 ×" + mul + "）</hiy>") : "";
        return "　<wht>" + slotWord + "</wht>　<hig>" + a.name + "</hig>（" + G.CLS[a.cls] + "）　" + G.effectText(a, obj.grade, mul) + extra;
    };

    /* 共鸣摘要（有才给） */
    G.resLines = function (obj) {
        var arr = G.list(obj);
        var c = G.clsCount(arr);
        var out = [];
        for (var k = 0; k < G.CLS_ORDER.length; k++) {
            var cls = G.CLS_ORDER[k];
            var n = c[cls] || 0;
            if (n >= 2) out.push("〈铭意共鸣·" + G.CLS[cls] + " " + n + " 条〉同脉各 ×" + G.mulFor(cls, c));
        }
        return out;
    };

    /* 装备详情尾部追加的一段（给 get_desc 用；无铭槽 / 无铭则不追加） */
    G.descBlock = function (obj) {
        var n = G.slots(obj);
        if (!n) return "";
        if (!(obj.temp && obj.temp.gm)) return "";
        var str = ["\n<hiy>—— 骨铭 ——</hiy>\n"];
        for (var i = 0; i < n; i++) str.push(G.line(obj, i) + "\n");
        var rs = G.resLines(obj);
        for (i = 0; i < rs.length; i++) str.push("<hiy>" + rs[i] + "</hiy>\n");
        return str.join("");
    };

    /* 已穿戴装备上的铭槽 / 共鸣计数（info 用） */
    G.equippedStats = function (me) {
        var slots = 0, filled = 0, res = 0;
        if (me && me.equipment) {
            for (var i = 0; i < me.equipment.length; i++) {
                var eq = me.equipment[i];
                if (!eq || !G.slots(eq)) continue;
                slots += G.slots(eq);
                var arr = G.list(eq);
                var c = G.clsCount(arr);
                for (var j = 0; j < arr.length; j++) if (arr[j]) filled++;
                for (var cls in c) if (c[cls] >= 2) res++;
            }
        }
        return { slots: slots, filled: filled, res: res };
    };

    /* ------------------------------------------------------------------ *
     *  洗骨：重刻未锁的槽
     * ------------------------------------------------------------------ */
    G.xi = function (me, obj, lockNos) {
        if (!obj || !obj.is_equipment) { me.notify("<hik>" + G.noSlotMsg(obj) + "</hik>"); return false; }
        var slots = G.slots(obj);
        if (!slots) { me.notify("<hik>" + G.noSlotMsg(obj) + "</hik>"); return false; }
        var locked = {};
        var lockCnt = 0;
        for (var k = 0; k < (lockNos || []).length; k++) {
            var raw = String(lockNos[k]).trim();
            if (!raw) continue;
            var n = Math.floor(Number(raw));
            if (!(n >= 1 && n <= slots)) {
                me.notify("<hik>「" + obj.name + "」只有 " + slots + " 个铭槽（槽号 1.." + slots + "）。</hik>");
                return false;
            }
            if (!locked[n]) { locked[n] = true; lockCnt++; }
        }
        if (lockCnt > G.LOCK_MAX) {
            me.notify("<hik>一次至多锁 " + G.LOCK_MAX + " 槽。</hik>");
            return false;
        }
        var cost = G.cost(obj, lockCnt);
        if (cnt(me, "st/xuanjing") < cost) {
            me.notify("<hik>玄晶不足：洗「" + obj.name + "」要 " + cost + " 枚（" + G.BASE[obj.grade] + " × " + (1 + lockCnt) + "），你身上只有 " + cnt(me, "st/xuanjing") + " 枚。</hik>");
            return false;
        }
        take(me, "st/xuanjing", cost);
        var cur = G.list(obj);
        var used = [];
        var i;
        for (i = 0; i < slots; i++) if (locked[i + 1] && cur[i]) used.push(cur[i].id);
        var next = [];
        for (i = 0; i < slots; i++) {
            if (locked[i + 1]) { next.push(cur[i] ? cur[i].id : G.EMPTY); continue; }
            var a = G.randomAffix(used);
            if (a) used.push(a.id);
            next.push(a ? a.id : G.EMPTY);
        }
        G.write(obj, next);
        if (equipped(me, obj)) me.recount();
        if (me.items_changed) me.items_changed(obj);
        var lines = [];
        lines.push("<hig>你以玄晶研粉、神识为凿，把「" + obj.name + "」骨上旧铭磨去重刻（耗玄晶 " + cost + " 枚" + (lockCnt ? "，锁 " + lockCnt + " 槽" : "") + "）：</hig>");
        for (i = 0; i < slots; i++) lines.push(G.line(obj, i));
        var rs = G.resLines(obj);
        for (i = 0; i < rs.length; i++) lines.push("<hiy>" + rs[i] + "</hiy>");
        if (!rs.length && slots >= 2 && G.MUL[slots]) lines.push("<wht>（" + slots + " 槽同脉可得 ×" + G.MUL[slots] + "；眼下未成共鸣）</wht>");
        for (i = 0; i < lines.length; i++) me.notify(lines[i]);
        return true;
    };

    /* ------------------------------------------------------------------ *
     *  定铭：把指定槽刻成指定词条
     * ------------------------------------------------------------------ */
    G.ding = function (me, obj, slotNo, key) {
        if (!obj || !obj.is_equipment) { me.notify("<hik>" + G.noSlotMsg(obj) + "</hik>"); return false; }
        var slots = G.slots(obj);
        if (!slots) { me.notify("<hik>" + G.noSlotMsg(obj) + "</hik>"); return false; }
        var n = Math.floor(Number(slotNo));
        if (!(n >= 1 && n <= slots)) {
            me.notify("<hik>「" + obj.name + "」只有 " + slots + " 个铭槽（槽号 1.." + slots + "）。</hik>");
            return false;
        }
        var affix = G.find(key);
        if (!affix) {
            me.notify("<hik>骨铭里没有「" + String(key || "").trim() + "」这一条——guming 看二十三铭。</hik>");
            return false;
        }
        var cur = G.list(obj);
        if (cur[n - 1] && cur[n - 1].id === affix.id) {
            me.notify("<hik>「" + obj.name + "」的" + G.SLOT_WORD[n - 1] + "槽上已经刻着「" + affix.name + "」了。</hik>");
            return false;
        }
        for (var i = 0; i < cur.length; i++) {
            if (i !== n - 1 && cur[i] && cur[i].id === affix.id) {
                me.notify("<hik>「" + obj.name + "」的" + G.SLOT_WORD[i] + "槽上已刻着「" + affix.name + "」——同一件装备上词条不重。</hik>");
                return false;
            }
        }
        var cost = G.dingCost(obj);
        if (cnt(me, "st/xuanjing") < cost) {
            me.notify("<hik>玄晶不足：定铭要 " + cost + " 枚（" + G.BASE[obj.grade] + " × " + G.DING_MUL + "），你身上只有 " + cnt(me, "st/xuanjing") + " 枚。</hik>");
            return false;
        }
        take(me, "st/xuanjing", cost);
        var ids = [];
        for (i = 0; i < slots; i++) ids.push(cur[i] ? cur[i].id : G.EMPTY);
        ids[n - 1] = affix.id;
        G.write(obj, ids);
        if (equipped(me, obj)) me.recount();
        if (me.items_changed) me.items_changed(obj);
        var lines = [];
        lines.push("<hig>你把「" + affix.name + "」一笔一画凿进「" + obj.name + "」的" + G.SLOT_WORD[n - 1] + "槽（耗玄晶 " + cost + " 枚）：</hig>");
        for (i = 0; i < slots; i++) lines.push(G.line(obj, i));
        var rs = G.resLines(obj);
        for (i = 0; i < rs.length; i++) lines.push("<hiy>" + rs[i] + "</hiy>");
        lines.push("<wht>" + affix.line + "</wht>");
        for (i = 0; i < lines.length; i++) me.notify(lines[i]);
        return true;
    };

    /* ------------------------------------------------------------------ *
     *  钩子：query_prop 叠加 + get_desc 追加（安装在 on_resource_loaded）
     * ------------------------------------------------------------------ */
    function install() {
        var _qp = CHARACTER.prototype.query_prop;
        CHARACTER.prototype.query_prop = function (key) {
            var v = _qp.call(this, key);
            var eqs = this.equipment;
            if (eqs && eqs.length) {
                for (var i = 0; i < eqs.length; i++) {
                    var eq = eqs[i];
                    if (!eq || !eq.temp || !eq.temp.gm) continue;
                    var c = G.propsOf(eq);
                    if (c && c[key]) v += c[key];
                }
            }
            return v;
        };
        var _gd = EQUIPMENT.prototype.get_desc;
        EQUIPMENT.prototype.get_desc = function (me) {
            var s = _gd.call(this, me);
            try {
                if (this.temp && this.temp.gm) s += G.descBlock(this);
            } catch (e) { }
            return s;
        };
    }

    const _prevLoaded = WORLD.on_resource_loaded;
    WORLD.on_resource_loaded = function () {
        if (_prevLoaded) _prevLoaded();
        try { install(); } catch (e) { if (WORLD.LOG && WORLD.LOG.error) WORLD.LOG.error("guming install: " + (e && e.message)); }
    };
})();