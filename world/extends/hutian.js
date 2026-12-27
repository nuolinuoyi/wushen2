/*
 * 壶天（v1.3）：芥子洞府 · 灵田。
 *
 * 东陆老辈人传下来的说法：从前有个背葫芦的种玉人，葫芦里装着半亩田，
 * 他走到哪儿，哪儿就多出一季好庄稼；坐化之后葫芦裂成两半，一半落在土里，
 * 一半落进肯种地的人心里。修士管这半亩地叫「壶天」。
 *
 * 壶天不过战斗、不进乘区、不产常驻属性，只把「真实时间」换成地里长出来的东西：
 *   开垦  hutian kai      逐块开地（1 → 6 块，灵石 + 玄晶，须壤力铺路）
 *   培土  hutian pei      壤力 0 → 5（薄 / 松 / 灵 / 宝 / 玉 / 仙），每级熟时 −6%，并解锁更高品的灵植
 *   买种  hutian mai      灵石买种，种子是真物品（world/obj/seed/<id>.js）
 *   播种  hutian zhong    记下播种时刻（毫秒时间戳），熟没熟、老没老全按真实时间算
 *   照料  hutian shui     每味灵植要照料 0..3 回，且要「应时」（第 k 回须在生长期 k/(care+1) 之后）
 *   收获  hutian shou     熟后至过熟宽限之内可收，过熟即老、只收得一把碎叶
 *   拔除  hutian qing     腾地（未熟 / 已熟 / 已枯皆可，不返种子）
 *   嫁接  hutian jia      壶天二期：把另一味的芽片嵌进正在长的砧木，一株两味（熟时多担半份、照料做两套、收成并收）
 *
 * 存档口径：format_temp 只认数字 / 字符串 / {e,v}，所以地块状态全拆成扁平 temp：
 *   ht_plots / ht_soil / ht_harv
 *   ht_p{i}_s（种 id）· ht_p{i}_t（播种毫秒时间戳）· ht_p{i}_c（已照料次数）· ht_p{i}_g（接穗种 id，v1.5）
 */
(function () {
    const H = WORLD.HUTIAN = {};

    H.MIN_LEVEL = 100;      // 壶天开口：道行满百级
    H.MAX_PLOT = 6;         // 最多六块地
    H.DIQI = 2;             // 今日地气所钟之味：收它时另 +2 玄晶
    H.SOIL_TIME = 6;        // 每级壤力熟时 −6%
    H.TITLE = "壶中主人";    // 壤力满阶（仙壤）所赐
    H.TITLE_TYPE = "hutian";

    /* v1.5 嫁接（稼接）：只在嫁接株上生效，单株旧路径一字不动 */
    H.GRAFT_TIME = 0.5;      // 嫁接株熟时 = 主株熟时 + 接穗熟时 × 0.5
    H.GRAFT_AT = 0.25;       // 砧木抽节：主株熟时过了 1/4 才接得活
    H.TWIN_XJ = 2;           // 双全（主穗两套照料都做足）：另给玄晶 ×2
    H.TWIN_TITLE_AT = 5;     // 双全满 5 次赐「并蒂翁」
    H.TITLE_GRAFT = "接木手"; // 头一回收到嫁接株
    H.TITLE_GRAFT_TYPE = "hutian_graft";
    H.TITLE_TWIN = "并蒂翁";
    H.TITLE_TWIN_TYPE = "hutian_twin";

    /* 壤力 0..5 */
    H.SOIL_NAMES = ["薄壤", "松壤", "灵壤", "宝壤", "玉壤", "仙壤"];
    /* 0→1 .. 4→5 所耗玄晶 */
    H.SOIL_COST = [200, 600, 1800, 5000, 12000];
    /* 0→1 .. 4→5 所需累计收成次数 */
    H.SOIL_HARV = [6, 18, 40, 80, 150];

    /* 开第 2..6 块地的价码：money 灵石 / xj 玄晶 / soil 须壤力 */
    H.PLOT_COST = [
        { money: 1500, xj: 0, soil: 0 },
        { money: 4000, xj: 80, soil: 1 },
        { money: 9000, xj: 240, soil: 2 },
        { money: 20000, xj: 600, soil: 3 },
        { money: 40000, xj: 1500, soil: 4 }
    ];

    H.INTRO = "老辈人讲，从前有个背葫芦的种玉人，走到哪儿，哪儿就多出一季好庄稼。他坐化以后，葫芦裂成两半：一半落在土里，一半落进肯种地的人心里。修士把这块随身的地叫作「壶天」——土是凉的，气是活的。";

    /* ------------------------------------------------------------------ *
     *  灵植七味（逐味手写：来历 / 性情 / 照料手段 / 收成档）
     *  mins 基础熟时（分）· soil 须壤力 · care 照料次数 · keep 过熟宽限（分）· price 种价（灵石）
     * ------------------------------------------------------------------ */
    H.SEEDS = [
        {
            id: "wangyou", name: "忘忧草", grade: "凡品",
            mins: 4, soil: 0, care: 0, keep: 10, price: 200,
            brief: "快生快老，一熟即枯",
            lore: "篱根下自生的细叶小草，日头一偏就抽穗，抽了穗不到一炷香的工夫便垂了头。种过它的人都说这草性子和人相反——它不等人，熟透了只肯站十息，你晚来一步，它就自己卷回土里去了。",
            careWords: [], careLines: [],
            yieldText: "玄晶 ×1",
            yield: function (me, c, ctx) { return { xj: 1 }; }
        },
        {
            id: "yusui", name: "玉髓稻", grade: "凡品",
            mins: 12, soil: 0, care: 0, keep: 180, price: 500,
            brief: "不必伺候，一季一季给修为",
            lore: "稻粒里的米浆泛着淡淡的青白，像含了一线玉髓，因此得名。它不挑地，也不必管，只管沉住气一季一季地长。种玉人当年把它撒在壶天的第一块地里，说是给刚入门的后生留的一口饭。",
            careWords: [], careLines: [],
            yieldText: "玄晶 ×2 ＋ 修为（当下道行升一级所需的两分）",
            yield: function (me, c, ctx) {
                return { xj: 2, exp: Math.round(WORLD.BAL.expNeed(me.level || 0) * 0.02) };
            }
        },
        {
            id: "zhuguo", name: "九转朱果", grade: "灵品",
            mins: 25, soil: 0, care: 1, keep: 240, price: 1500,
            brief: "疏果定成色：疏过的转九转，没疏的只结一把青蒂子",
            lore: "一枝上能开十几朵花，可十朵花里只坐得三五个果。要的是挨着个儿把瘪的、歪的、挤成一团的细果掐下去，剩下的几颗才肯把颜色一层一层转成朱红——九转之名，就是这么一转一转转出来的。",
            careWords: ["疏果"],
            careLines: ["指腹捻过花蒂，把瘪的、歪的、挤成一团的细果一颗颗掐掉，只留朝南的几颗。"],
            yieldText: "玄晶 ×8（疏果）／×3（未疏）",
            yield: function (me, c, ctx) { return { xj: c >= 1 ? 8 : 3 }; }
        },
        {
            id: "qianji", name: "牵机藤", grade: "灵品",
            mins: 40, soil: 1, care: 1, keep: 180, price: 3000,
            brief: "引藤上架；邻株熟而待收时借一线生气，多结一节",
            lore: "藤细而韧，一节一节往旁边摸，摸到近处有活物，便把须子搭过去。老药农说它「不害邻，只借气」——邻株正是熟透待收的时候，它借得最足；邻株若已经收了，它就老老实实长自己的。",
            careWords: ["引藤"],
            careLines: ["你把藤梢轻轻搭上竹引子，藤身抖了抖，像认路似的把须子探了出去。"],
            yieldText: "玄晶 ×10（引藤）／×4（未引）；借邻另 ＋6",
            yield: function (me, c, ctx) {
                var base = c >= 1 ? 10 : 4;
                if (ctx && ctx.neighborRipe) return { xj: base + 6, line: "藤丝顺着风搭到邻株上，借来一线生气——这一节结得格外沉。" };
                return { xj: base };
            }
        },
        {
            id: "shiru", name: "石乳芝", grade: "玄品",
            mins: 55, soil: 2, care: 2, keep: 300, price: 8000,
            brief: "两回伺候：先拭石乳，再覆新苔",
            lore: "生在滴水穿石的旧岩洞里的芝草，芝盖上一层一层泌着石乳似的白膏。要先用软绢把石乳拭净，再覆一层新苔护着；两回伺候缺了一回，它就只肯给你一把苦灰。",
            careWords: ["拭石", "覆苔"],
            careLines: [
                "软绢沿着芝盖打圈，把泌出的白膏一点点拭去，露出底下细密的纹路。",
                "你把新采的青苔撕碎了覆在芝根上，指缝里全是潮湿的土腥气。"
            ],
            yieldText: "悟道石 ×1（照料 2 回）／玄晶 ×12（1 回）／×4（0 回）",
            yield: function (me, c, ctx) {
                if (c >= 2) return { ws: 1 };
                return { xj: c >= 1 ? 12 : 4 };
            }
        },
        {
            id: "taiyin", name: "太阴昙", grade: "玄品",
            mins: 90, soil: 3, care: 2, keep: 360, price: 20000,
            brief: "两回伺候：头回敛露，二回遮灯",
            lore: "月夜才肯开的一朵昙花，花瓣薄如蝉翼，花心聚着一粒凝露似的东西。头一回要把叶心的夜露敛走，第二回要替它遮住灯火——灯影一晃，那粒东西就散了，只剩一朵空花。",
            careWords: ["敛露", "遮灯"],
            careLines: [
                "你拿瓷匙贴着花瓣，把叶心那几颗夜露一匙一匙敛进小瓶，瓶壁沁出一层凉意。",
                "你把纸罩轻轻扣在花上，灯影一晃，偌大的花里只剩花心那一点白。"
            ],
            yieldText: "元晶 ×1（照料 2 回）／玄晶 ×20（1 回）／×6（0 回）",
            yield: function (me, c, ctx) {
                if (c >= 2) return { yj: 1 };
                return { xj: c >= 1 ? 20 : 6 };
            }
        },
        {
            id: "wenxin", name: "问心莲", grade: "宝品",
            mins: 150, soil: 4, care: 3, keep: 480, price: 50000,
            brief: "三回洗心：换水、洗心、叩莲",
            lore: "莲花九瓣，瓣瓣映水如镜。养它的人要换三回清水、洗三回心：头一回洗去浮躁，第二回洗去贪求，第三回才敢伸手叩一叩莲心。三回都到了，莲心才肯吐出两粒舍利样的白子；少了一回，它就只结一蓬空蓬。",
            careWords: ["换水", "洗心", "叩莲"],
            careLines: [
                "你把旧水舀干，换上清澄的新水，水面浮起一层细细的泥。",
                "你在水边坐下，把心里那些急的、贪的念头一件件放下，水色慢慢静了。",
                "你屈指在莲瓣上轻轻一叩，九瓣齐颤，莲心微微吐出一点白光。"
            ],
            yieldText: "悟道石 ×2（照料 3 回）／×1（2 回）／玄晶 ×18（1 回）／×5（0 回）",
            yield: function (me, c, ctx) {
                if (c >= 3) return { ws: 2 };
                if (c === 2) return { ws: 1 };
                return { xj: c >= 1 ? 18 : 5 };
            }
        }
    ];

    /* ------------------------------------------------------------------ *
     *  查表与换算
     * ------------------------------------------------------------------ */
    H.byId = function (id) {
        for (var i = 0; i < H.SEEDS.length; i++) if (H.SEEDS[i].id === id) return H.SEEDS[i];
        return null;
    };

    /* 认 id / 全名 / 带「籽」或「种子」的名字 / 名字里带 */
    H.find = function (key) {
        if (!key) return null;
        var raw = String(key).trim();
        if (!raw) return null;
        var i;
        var hit = H.byId(raw);
        if (hit) return hit;
        var cands = [raw, raw.replace(/(籽|种子)$/, "")];
        for (var k = 0; k < cands.length; k++) {
            var c = cands[k];
            if (!c) continue;
            for (i = 0; i < H.SEEDS.length; i++) if (H.SEEDS[i].name === c) return H.SEEDS[i];
        }
        for (k = 0; k < cands.length; k++) {
            var cc = cands[k];
            if (!cc) continue;
            for (i = 0; i < H.SEEDS.length; i++) if (H.SEEDS[i].name.indexOf(cc) >= 0) return H.SEEDS[i];
        }
        /* 玩家打的比种名还长（如「问心莲藕」）也认 */
        for (k = 0; k < cands.length; k++) {
            var c3 = cands[k];
            if (!c3) continue;
            for (i = 0; i < H.SEEDS.length; i++) if (c3.indexOf(H.SEEDS[i].name) >= 0) return H.SEEDS[i];
        }
        return null;
    };

    H.opened = function (me) { return (me.level || 0) >= H.MIN_LEVEL; };

    H.plots = function (me) {
        var n = Math.floor(Number(me.query_temp("ht_plots", 1)) || 1);
        if (n < 1) n = 1;
        if (n > H.MAX_PLOT) n = H.MAX_PLOT;
        return n;
    };

    H.soil = function (me) {
        var s = Math.floor(Number(me.query_temp("ht_soil", 0)) || 0);
        if (s < 0) s = 0;
        if (s > H.SOIL_NAMES.length - 1) s = H.SOIL_NAMES.length - 1;
        return s;
    };

    H.harv = function (me) { return Math.floor(Number(me.query_temp("ht_harv", 0)) || 0); };

    /* 熟时（毫秒）：基础分钟 × (100 − 6×壤力) / 100，最少 1 分钟 */
    H.growMs = function (seed, soil) {
        var s = soil || 0;
        var mins = Math.round(seed.mins * (100 - H.SOIL_TIME * s) / 100);
        if (mins < 1) mins = 1;
        return mins * 60000;
    };
    H.growMins = function (seed, soil) { return Math.round(H.growMs(seed, soil) / 60000); };

    /* 第 k 回照料（k 从 1 起）最早可在播种后多久做 */
    H.careAt = function (seed, soil, k) { return H.growMs(seed, soil) * k / (seed.care + 1); };

    /* ---- v1.5 嫁接换算（sub 为接穗，传 null 即旧版单株） ---- */
    /* 接穗：ht_p{i}_g；认得的、且与主株不同味才作数 */
    H.graftAt = function (me, i) {
        var gid = me.query_temp("ht_p" + i + "_g", null);
        if (!gid) return null;
        var sub = H.byId(gid);
        if (!sub) return null;
        var m = H.plotAt(me, i);
        if (!m || m.seed.id === sub.id) return null;
        return sub;
    };
    /* 熟时：主株熟时 + 接穗熟时 × GRAFT_TIME（无接穗即主株熟时） */
    H.growMsG = function (seed, soil, sub) {
        var base = H.growMs(seed, soil);
        if (!sub) return base;
        return base + Math.round(H.growMs(sub, soil) * H.GRAFT_TIME);
    };
    H.growMinsG = function (seed, soil, sub) { return Math.round(H.growMsG(seed, soil, sub) / 60000); };
    /* 照料总回数：主回 + 穗回 */
    H.careTotal = function (seed, sub) { return seed.care + (sub ? sub.care : 0); };
    /* 第 k 回照料的应时门槛（按嫁接后的总熟时与总回数摊） */
    H.careAtG = function (seed, soil, sub, k) { return H.growMsG(seed, soil, sub) * k / (H.careTotal(seed, sub) + 1); };
    /* 第 k 回照料的手段名与文案：主株的在前，接穗的在后 */
    H.careStep = function (seed, sub, k) {
        if (k <= seed.care) return { word: seed.careWords[k - 1] || "照料", line: seed.careLines[k - 1] || "" };
        if (sub) {
            var j = k - seed.care - 1;
            return { word: sub.careWords[j] || "照料", line: sub.careLines[j] || "" };
        }
        return { word: "照料", line: "" };
    };
    /* 田录两个计数 */
    H.graftCnt = function (me) { return Math.floor(Number(me.query_temp("ht_graft", 0)) || 0); };
    H.twinCnt = function (me) { return Math.floor(Number(me.query_temp("ht_twin", 0)) || 0); };

    /* 今日地气所钟的一味：按东八区自然日 7 味轮值 */
    H.todayId = function () {
        var day = Math.floor((Date.now() + 8 * 3600 * 1000) / 86400000);
        var n = H.SEEDS.length;
        return H.SEEDS[((day % n) + n) % n].id;
    };

    /* 时长好读：X 秒 / X 分 Y 秒 / X 时 Y 分 */
    H.fmtSpan = function (ms) {
        var sec = Math.max(0, Math.round(ms / 1000));
        if (sec < 60) return sec + " 秒";
        var m = Math.floor(sec / 60), s = sec % 60;
        if (m < 60) return s ? (m + " 分 " + s + " 秒") : (m + " 分");
        var h = Math.floor(m / 60), mm = m % 60;
        return mm ? (h + " 时 " + mm + " 分") : (h + " 时");
    };

    /* ------------------------------------------------------------------ *
     *  地块读写
     * ------------------------------------------------------------------ */
    H.plotAt = function (me, i) {
        var sid = me.query_temp("ht_p" + i + "_s", null);
        if (!sid) return null;
        var seed = H.byId(sid);
        if (!seed) return null;
        return {
            i: i, seed: seed,
            t: Number(me.query_temp("ht_p" + i + "_t", 0)) || 0,
            c: Math.floor(Number(me.query_temp("ht_p" + i + "_c", 0)) || 0)
        };
    };

    /* st: grow（未熟）/ ripe（已熟待收）/ withered（已过熟） */
    H.stateOf = function (me, i, now) {
        if (now == null) now = Date.now();
        var p = H.plotAt(me, i);
        if (!p) return null;
        var soil = H.soil(me);
        var sub = H.graftAt(me, i);
        var gms = H.growMsG(p.seed, soil, sub);
        var ripeAt = p.t + gms;
        var endAt = ripeAt + p.seed.keep * 60000;
        var st = now < ripeAt ? "grow" : (now <= endAt ? "ripe" : "withered");
        return {
            i: i, seed: p.seed, t: p.t, c: p.c, soil: soil, g: sub,
            care: H.careTotal(p.seed, sub),
            growMs: gms, ripeAt: ripeAt, endAt: endAt, st: st,
            left: Math.max(0, ripeAt - now), over: Math.max(0, now - ripeAt), grace: Math.max(0, endAt - now)
        };
    };

    H.clearPlot = function (me, i) {
        me.remove_temp("ht_p" + i + "_s");
        me.remove_temp("ht_p" + i + "_t");
        me.remove_temp("ht_p" + i + "_c");
        me.remove_temp("ht_p" + i + "_g");
    };

    function cnt(me, path) {
        var o = me.find_obj_bypath(path);
        return (o && o.count) || 0;
    }
    function take(me, path, n) {
        if (!n) return;
        var o = me.find_obj_bypath(path);
        if (o) me.remove_obj(o, n);
    }
    H.cnt = cnt;

    /* 壶天未启时的统一回绝 */
    H.gate = function (me) {
        if (H.opened(me)) return true;
        me.notify("<hik>壶天未启：须道行满 " + H.MIN_LEVEL + " 级，那半只葫芦才肯认主。（你如今 " + (me.level || 0) + " 级）</hik>");
        return false;
    };

    /* ------------------------------------------------------------------ *
     *  农活
     * ------------------------------------------------------------------ */

    /* 开垦下一块地 */
    H.kai = function (me) {
        if (!H.gate(me)) return false;
        var plots = H.plots(me);
        if (plots >= H.MAX_PLOT) {
            me.notify("<hik>壶天里就辟了 " + H.MAX_PLOT + " 块地，再多就要撑破这半只葫芦了。</hik>");
            return false;
        }
        var cost = H.PLOT_COST[plots - 1];
        var soil = H.soil(me);
        if (soil < cost.soil) {
            me.notify("<hik>开第 " + (plots + 1) + " 块地须壤力 ≥ " + cost.soil + "（" + H.SOIL_NAMES[cost.soil] + "）；你这片地眼下还是「" + H.SOIL_NAMES[soil] + "」，先 hutian pei 培土。</hik>");
            return false;
        }
        if ((me.money || 0) < cost.money) {
            me.notify("<hik>灵石不足：拓第 " + (plots + 1) + " 块地要 " + cost.money + " 灵石，你身上只有 " + (me.money || 0) + "。</hik>");
            return false;
        }
        if (cost.xj && cnt(me, "st/xuanjing") < cost.xj) {
            me.notify("<hik>玄晶不足：拓第 " + (plots + 1) + " 块地要 " + cost.xj + " 枚，你身上只有 " + cnt(me, "st/xuanjing") + " 枚。</hik>");
            return false;
        }
        me.add_money(-cost.money, "拓壶天第 " + (plots + 1) + " 块地");
        if (cost.xj) take(me, "st/xuanjing", cost.xj);
        me.set_temp("ht_plots", plots + 1);
        me.notify("<hig>你顺着葫芦内壁又拓出第 " + (plots + 1) + " 块地（共 " + (plots + 1) + " 块）。土是新翻的，还带着一股凉气。</hig>");
        return true;
    };

    /* 培土：壤力 +1 */
    H.pei = function (me) {
        if (!H.gate(me)) return false;
        var soil = H.soil(me);
        if (soil >= H.SOIL_NAMES.length - 1) {
            me.notify("<hik>已是仙壤，再没什么可培的了。</hik>");
            return false;
        }
        var need = H.SOIL_COST[soil], hreq = H.SOIL_HARV[soil];
        var harv = H.harv(me);
        if (harv < hreq) {
            me.notify("<hik>培土须先有足够的收成垫底：培到「" + H.SOIL_NAMES[soil + 1] + "」要累计收成 " + hreq + " 次，你眼下只收了 " + harv + " 次。</hik>");
            return false;
        }
        if (cnt(me, "st/xuanjing") < need) {
            me.notify("<hik>玄晶不足：培到「" + H.SOIL_NAMES[soil + 1] + "」要 " + need + " 枚，你身上只有 " + cnt(me, "st/xuanjing") + " 枚。</hik>");
            return false;
        }
        take(me, "st/xuanjing", need);
        me.set_temp("ht_soil", soil + 1);
        me.notify("<hig>你把玄晶研成细粉，一层一层撒进地里。土色先是一沉，随后慢慢润开来——壤力升到了「" + H.SOIL_NAMES[soil + 1] + "」。</hig>");
        if (soil + 1 >= H.SOIL_NAMES.length - 1) {
            me.add_title(H.TITLE, H.TITLE_TYPE);
            me.notify("<hiy>壤力满阶：仙壤。此后你在这片地里种下的每一味，熟时都短了三成；壶天也认了主——称号「" + H.TITLE + "」。</hiy>");
        }
        return true;
    };

    /* 买种 */
    H.buy = function (me, key, num) {
        if (!H.gate(me)) return false;
        var seed = H.find(key);
        if (!seed) {
            me.notify("<hik>种市上没有「" + String(key || "").trim() + "」这一味灵种——hutian 看看七味价目。</hik>");
            return false;
        }
        num = Math.floor(Number(num) || 0);
        if (num <= 0) num = 1;
        if (num > 99) num = 99;
        var cost = seed.price * num;
        if ((me.money || 0) < cost) {
            me.notify("<hik>灵石不足：" + seed.name + "籽 " + num + " 粒要 " + cost + " 灵石，你身上只有 " + (me.money || 0) + "。</hik>");
            return false;
        }
        me.add_money(-cost, "买" + seed.name + "籽 ×" + num);
        me.add_obj("seed/" + seed.id, num);
        me.notify("<hig>你在种市买了 " + seed.name + "籽 ×" + num + "，花了 " + cost + " 灵石。</hig>");
        return true;
    };

    /* 播种 */
    H.plant = function (me, plotNo, key) {
        if (!H.gate(me)) return false;
        var i = Math.floor(Number(plotNo)) - 1;
        var plots = H.plots(me);
        if (!(i >= 0 && i < plots)) {
            me.notify("<hik>你只有 " + plots + " 块地（第 1 .. " + plots + " 块）。</hik>");
            return false;
        }
        var cur = H.plotAt(me, i);
        if (cur) {
            me.notify("<hik>第 " + (i + 1) + " 块地里还长着" + cur.seed.name + "，先收了或拔了再种。</hik>");
            return false;
        }
        var seed = H.find(key);
        if (!seed) {
            me.notify("<hik>没有「" + String(key || "").trim() + "」这味灵种——hutian 看看七味价目。</hik>");
            return false;
        }
        var soil = H.soil(me);
        if (soil < seed.soil) {
            me.notify("<hik>" + seed.name + "只肯长在" + H.SOIL_NAMES[seed.soil] + "以上的地里（须壤力 " + seed.soil + "）；你这片地还是「" + H.SOIL_NAMES[soil] + "」，先 hutian pei 培土。</hik>");
            return false;
        }
        if (cnt(me, "seed/" + seed.id) < 1) {
            me.notify("<hik>你身上没有" + seed.name + "籽——hutian mai " + seed.name + " 可买。</hik>");
            return false;
        }
        take(me, "seed/" + seed.id, 1);
        me.set_temp("ht_p" + i + "_s", seed.id);
        me.set_temp("ht_p" + i + "_t", Date.now());
        me.remove_temp("ht_p" + i + "_c");
        me.remove_temp("ht_p" + i + "_g");
        var mins = H.growMins(seed, soil);
        me.notify("<hig>你把" + seed.name + "籽按进第 " + (i + 1) + " 块地。" + (soil ? "壤气一涌，土面浮起一层细润的光，" : "") + "约 " + mins + " 分钟后可收" + (seed.care ? "；生长期内还要照料 " + seed.care + " 回（hutian shui " + (i + 1) + "）" : "") + "。</hig>");
        return true;
    };

    /* 照料：要应时 */
    H.care = function (me, plotNo) {
        if (!H.gate(me)) return false;
        var i = Math.floor(Number(plotNo)) - 1;
        var plots = H.plots(me);
        if (!(i >= 0 && i < plots)) {
            me.notify("<hik>你只有 " + plots + " 块地（第 1 .. " + plots + " 块）。</hik>");
            return false;
        }
        var now = Date.now();
        var st = H.stateOf(me, i, now);
        if (!st) {
            me.notify("<hik>第 " + (i + 1) + " 块地空着，没什么可照料的。</hik>");
            return false;
        }
        var seed = st.seed;
        var nm = st.g ? (seed.name + " ⊕ " + st.g.name) : seed.name;
        if (!st.care) {
            me.notify("<hik>" + nm + "不用人操心，让它自己长就是了。</hik>");
            return false;
        }
        if (st.st === "ripe") {
            me.notify("<hik>" + nm + "已经熟了，照料不进去了——hutian shou " + (i + 1) + " 收了吧。</hik>");
            return false;
        }
        if (st.st === "withered") {
            me.notify("<hik>" + nm + "已经老了，浇水也救不回来——hutian qing " + (i + 1) + " 拔了吧。</hik>");
            return false;
        }
        if (st.c >= st.care) {
            me.notify("<hik>" + nm + "已经照料足了（" + st.c + "/" + st.care + "），余下的只等时辰。</hik>");
            return false;
        }
        var needAt = H.careAtG(seed, st.soil, st.g, st.c + 1);
        var elapsed = now - st.t;
        if (elapsed < needAt) {
            me.notify("<hik>还不到时候：第 " + (st.c + 1) + " 回照料要在播种后 " + H.fmtSpan(needAt) + " 才做得（还差 " + H.fmtSpan(needAt - elapsed) + "）。</hik>");
            return false;
        }
        var c2 = st.c + 1;
        me.set_temp("ht_p" + i + "_c", c2);
        var step = H.careStep(seed, st.g, c2);
        if (st.g && c2 > seed.care) {
            me.notify("<hig>你为嫁接株（" + nm + "）的接穗" + st.g.name + "「" + step.word + "」：" + step.line + "（照料 " + c2 + "/" + st.care + "）</hig>");
        } else if (st.g) {
            me.notify("<hig>你为嫁接株（" + nm + "）的砧木" + seed.name + "「" + step.word + "」：" + step.line + "（照料 " + c2 + "/" + st.care + "）</hig>");
        } else {
            me.notify("<hig>你为" + seed.name + "「" + step.word + "」：" + step.line + "（照料 " + c2 + "/" + st.care + "）</hig>");
        }
        return true;
    };

    /* 嫁接（v1.5）：把另一味的芽片嵌进正在长的砧木
       门槛：生长中 · 本季未接 · 另一味 · 接穗须壤力 · 身上有 1 粒接穗籽 · 主株熟时过了 1/4（砧木抽节） */
    H.jia = function (me, plotNo, key) {
        if (!H.gate(me)) return false;
        var i = Math.floor(Number(plotNo)) - 1;
        var plots = H.plots(me);
        if (!(i >= 0 && i < plots)) {
            me.notify("<hik>你只有 " + plots + " 块地（第 1 .. " + plots + " 块）。</hik>");
            return false;
        }
        var now = Date.now();
        var st = H.stateOf(me, i, now);
        if (!st) {
            me.notify("<hik>第 " + (i + 1) + " 块地空着，没有砧木可接。</hik>");
            return false;
        }
        var seed = st.seed;
        if (st.st === "ripe") {
            me.notify("<hik>第 " + (i + 1) + " 块地的" + seed.name + "已经熟了，接不进去了——hutian shou " + (i + 1) + " 收了吧。</hik>");
            return false;
        }
        if (st.st === "withered") {
            me.notify("<hik>第 " + (i + 1) + " 块地的" + seed.name + "已经老了，接不活了——hutian qing " + (i + 1) + " 拔了吧。</hik>");
            return false;
        }
        if (st.g) {
            me.notify("<hik>第 " + (i + 1) + " 块地这株已经嫁接过一回了（接穗" + st.g.name + "）——一株只接一穗。</hik>");
            return false;
        }
        var sub = H.find(key);
        if (!sub) {
            me.notify("<hik>没有「" + String(key || "").trim() + "」这味接穗——hutian 看看七味灵植。</hik>");
            return false;
        }
        if (sub.id === seed.id) {
            me.notify("<hik>同一味接不成——嫁接要的是两样的根底，" + seed.name + "接不了" + sub.name + "。</hik>");
            return false;
        }
        var soil = H.soil(me);
        if (soil < sub.soil) {
            me.notify("<hik>接穗" + sub.name + "只肯在" + H.SOIL_NAMES[sub.soil] + "以上长（须壤力 " + sub.soil + "）；你这片地还是「" + H.SOIL_NAMES[soil] + "」。</hik>");
            return false;
        }
        if (cnt(me, "seed/" + sub.id) < 1) {
            me.notify("<hik>你身上没有" + sub.name + "籽——hutian mai " + sub.name + " 买了再来接。</hik>");
            return false;
        }
        var needAt = Math.round(H.growMs(seed, soil) * H.GRAFT_AT);
        var elapsed = now - st.t;
        if (elapsed < needAt) {
            me.notify("<hik>砧木还嫩：" + seed.name + "的熟时过了四分之一（播种后 " + H.fmtSpan(needAt) + "）才接得活，还差 " + H.fmtSpan(needAt - elapsed) + "。</hik>");
            return false;
        }
        take(me, "seed/" + sub.id, 1);
        me.set_temp("ht_p" + i + "_g", sub.id);
        var gms = H.growMsG(seed, soil, sub);
        var tot = H.careTotal(seed, sub);
        me.notify("<hig>你剖开" + seed.name + "的根皮，把" + sub.name + "的芽片嵌进去，拿草茎缠紧。两根的气一交，叶尖抖了一下——接活了。</hig>");
        me.notify("<wht>此后这一株的熟时要到 " + H.fmtSpan(gms) + "（原 " + H.growMins(seed, soil) + " 分 ＋ 接穗 " + H.growMins(sub, soil) + " 分的一半），照料共 " + tot + " 回（砧木 " + seed.care + " 回 ＋ 接穗 " + sub.care + " 回）。收成时两味并收——砧木的按砧木的照料算，接穗的按接穗自己的照料算。</wht>");
        return true;
    };

    /* 收获 */
    H.harvest = function (me, plotNo) {
        if (!H.gate(me)) return false;
        var i = Math.floor(Number(plotNo)) - 1;
        var plots = H.plots(me);
        if (!(i >= 0 && i < plots)) {
            me.notify("<hik>你只有 " + plots + " 块地（第 1 .. " + plots + " 块）。</hik>");
            return false;
        }
        var now = Date.now();
        var st = H.stateOf(me, i, now);
        if (!st) {
            me.notify("<hik>第 " + (i + 1) + " 块地空着，没东西可收。</hik>");
            return false;
        }
        var seed = st.seed;
        if (st.st === "grow") {
            me.notify("<hik>" + seed.name + "还没熟——还差 " + H.fmtSpan(st.left) + "。</hik>");
            return false;
        }
        if (st.st === "withered") {
            H.clearPlot(me, i);
            me.notify("<hik>第 " + (i + 1) + " 块地的" + seed.name + "过了时辰，枯在地里了，只收得一把碎叶。地倒是腾出来了。</hik>");
            return true;
        }
        /* 熟透待收：无接穗者走 v1.3 单株原路，一字不动 */
        var sub = st.g;
        if (!sub) {
            var ctx = { neighborRipe: false, soil: st.soil, i: i };
            if (seed.id === "qianji") {
                for (var k = 0; k < 2; k++) {
                    var j = k === 0 ? i - 1 : i + 1;
                    if (j < 0 || j >= plots) continue;
                    var ns = H.stateOf(me, j, now);
                    if (ns && ns.st === "ripe") { ctx.neighborRipe = true; break; }
                }
            }
            var out = seed.yield(me, st.c, ctx) || {};
            var diqi = 0;
            if (H.todayId() === seed.id) { diqi = H.DIQI; out.xj = (out.xj || 0) + diqi; }
            var parts = [];
            if (out.xj) { me.add_obj("st/xuanjing", out.xj); parts.push("玄晶 ×" + out.xj); }
            if (out.ws) { me.add_obj("st/wudaoshi", out.ws); parts.push("悟道石 ×" + out.ws); }
            if (out.yj) { me.add_obj("st/yuanjing", out.yj); parts.push("元晶 ×" + out.yj); }
            if (out.exp) { me.add_exp(out.exp, 0); parts.push("修为 " + out.exp); }
            H.clearPlot(me, i);
            me.set_temp("ht_harv", H.harv(me) + 1);
            me.notify("<hig>你收了第 " + (i + 1) + " 块地的" + seed.name + "：" + (parts.length ? parts.join("、") : "空空如也") + "。" + (diqi ? "（今日地气所钟，另得玄晶 ×" + diqi + "）" : "") + "</hig>");
            if (out.line) me.notify("<wht>" + out.line + "</wht>");
            return true;
        }
        /* —— 嫁接株（v1.5）：主穗并收 —— */
        var cMain = Math.min(st.c, seed.care);
        var cSub = Math.max(0, st.c - seed.care);
        if (cSub > sub.care) cSub = sub.care;
        var gctx = { neighborRipe: false, soil: st.soil, i: i };
        if (seed.id === "qianji" || sub.id === "qianji") {
            for (var gk = 0; gk < 2; gk++) {
                var gj = gk === 0 ? i - 1 : i + 1;
                if (gj < 0 || gj >= plots) continue;
                var gns = H.stateOf(me, gj, now);
                if (gns && gns.st === "ripe") { gctx.neighborRipe = true; break; }
            }
        }
        var o1 = seed.yield(me, cMain, gctx) || {};
        var o2 = sub.yield(me, cSub, gctx) || {};
        var gxj = (o1.xj || 0) + (o2.xj || 0);
        var gws = (o1.ws || 0) + (o2.ws || 0);
        var gyj = (o1.yj || 0) + (o2.yj || 0);
        var gexp = (o1.exp || 0) + (o2.exp || 0);
        var twin = st.c >= st.care;
        if (twin) gxj += H.TWIN_XJ;
        var gdiqi = 0;
        if (H.todayId() === seed.id || H.todayId() === sub.id) { gdiqi = H.DIQI; gxj += gdiqi; }
        var gparts = [];
        if (gxj) { me.add_obj("st/xuanjing", gxj); gparts.push("玄晶 ×" + gxj); }
        if (gws) { me.add_obj("st/wudaoshi", gws); gparts.push("悟道石 ×" + gws); }
        if (gyj) { me.add_obj("st/yuanjing", gyj); gparts.push("元晶 ×" + gyj); }
        if (gexp) { me.add_exp(gexp, 0); gparts.push("修为 " + gexp); }
        H.clearPlot(me, i);
        me.set_temp("ht_harv", H.harv(me) + 1);
        me.set_temp("ht_graft", H.graftCnt(me) + 1);
        me.notify("<hig>你收了第 " + (i + 1) + " 块地的嫁接株（砧木" + seed.name + " ⊕ 接穗" + sub.name + "）：" + (gparts.length ? gparts.join("、") : "空空如也") + "。"
            + (twin ? "（双全：两套照料都做足了，另得玄晶 ×" + H.TWIN_XJ + "）" : "") + (gdiqi ? "（今日地气所钟，另得玄晶 ×" + gdiqi + "）" : "") + "</hig>");
        if (o1.line) me.notify("<wht>" + o1.line + "</wht>");
        if (o2.line) me.notify("<wht>" + o2.line + "</wht>");
        if (twin) {
            me.set_temp("ht_twin", H.twinCnt(me) + 1);
            me.notify("<hiy>并蒂同收：一根根上开出两样的花，两套工夫都做到了家——田录上添一笔「双全」。</hiy>");
        }
        if (H.graftCnt(me) === 1) {
            me.add_title(H.TITLE_GRAFT, H.TITLE_GRAFT_TYPE);
            me.notify("<hiy>田录上添了头一笔：收成嫁接株。壶天赐号「" + H.TITLE_GRAFT + "」。</hiy>");
        }
        if (twin && H.twinCnt(me) === H.TWIN_TITLE_AT) {
            me.add_title(H.TITLE_TWIN, H.TITLE_TWIN_TYPE);
            me.notify("<hiy>双全已满 " + H.TWIN_TITLE_AT + " 度：肯把两套照料回回做足的，方当得起壶天一句「" + H.TITLE_TWIN + "」。</hiy>");
        }
        return true;
    };

    /* 拔除（清地） */
    H.clear = function (me, plotNo) {
        if (!H.gate(me)) return false;
        var i = Math.floor(Number(plotNo)) - 1;
        var plots = H.plots(me);
        if (!(i >= 0 && i < plots)) {
            me.notify("<hik>你只有 " + plots + " 块地（第 1 .. " + plots + " 块）。</hik>");
            return false;
        }
        var st = H.stateOf(me, i, Date.now());
        if (!st) {
            me.notify("<hik>第 " + (i + 1) + " 块地本来就是空的。</hik>");
            return false;
        }
        H.clearPlot(me, i);
        var note = st.st === "ripe" ? "（都熟透了，怪可惜的）" : (st.st === "grow" ? "（苗才长了 " + H.fmtSpan(Date.now() - st.t) + "）" : "（枯株）");
        me.notify("<wht>你把第 " + (i + 1) + " 块地里的" + st.seed.name + "连根拔了" + note + "，地空出来了。</wht>");
        return true;
    };
})();