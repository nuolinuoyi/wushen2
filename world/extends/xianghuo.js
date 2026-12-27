/*
 * 香火（v1.2）：师门供奉与「法旨」。
 *
 * 四家山门（太微观 / 玄丘书院 / 赤梧山 / 幽泉教）拜师之后各有一本香火簿：
 *   朝拜  xianghuo bai          每日一次 +8
 *   贡物  xianghuo gong <物>     供本门所认的三样贡物（5 / 12 / 20），每日至多计 60
 *   除恶  击杀本门两位宿敌之一    +30，每日至多计 2 次
 * 香火到阶（60 / 240 / 600 / 1400 / 2800）发一次赏格；阶位每高一级，
 * 本门独有的「法旨」（xianghuo zhi，战中可用、每日三次）就重一分。
 *
 * 香火不产出常驻属性，也不新增乘区：四道法旨全走既有 COMBAT.hit / dot / buff / heal / mp。
 * 四家互斥：拜了哪座山门，就只供哪座山门的香。
 */
(function () {
    const XH = WORLD.XIANGHUO = {};

    XH.DAILY = 8;          // 朝拜一次所得
    XH.GONG_CAP = 60;      // 每日贡物计入的香火上限
    XH.FOE_ADD = 30;       // 除恶（击杀本门宿敌）一次所得
    XH.FOE_TIMES = 2;      // 每日除恶计次上限
    XH.ZHI_PER_DAY = 3;    // 法旨每日可宣次数
    XH.ZHI_CD = 2500;      // 法旨余音（内部冷却，毫秒）

    /* 阶位门槛（1..5 阶），与阶名一一对应 */
    XH.TIERS = [60, 240, 600, 1400, 2800];

    /* 升阶赏格（按阶各发一次）：ws 悟道石 / xj 玄晶 / pt 悟道点 / title 五阶称号 */
    XH.MILE = {
        1: { ws: 2, xj: 200 },
        2: { ws: 3, xj: 400 },
        3: { pt: 1, ws: 2 },
        4: { pt: 1, xj: 800 },
        5: { pt: 2, xj: 1600, title: true }
    };

    XH.FAM = {
        /* ------------------------------------------------------------------ */
        TAIWEI: {
            id: "TAIWEI", name: "太微观",
            titles: ["添香道童", "执香弟子", "香堂执事", "奉剑执礼", "玉京香主"],
            words: [
                "香堂里的老道人接过你的香，往炉里一插，头也没抬——炉边多了一个蒲团。",
                "执事把一枚磨得发亮的木牌挂到你腰上，牌上只刻一个字：「微」。",
                "香堂的钥匙交到了你手里。从此玉京峰上那炉香，由你来添。",
                "掌门换了常服来上香，三炷香插得一般齐。他看了你一眼：「剑，要配得上香。」",
                "峰顶的钟为你敲了三响。钟声散尽，玉京峰上下都知道：这座香堂，往后有你的名字。"
            ],
            gong: [
                { path: "res/canjian_hunjing", name: "残剑魂晶", from: "玉京剑冢（520–680）", xh: 5, word: "玉京剑冢里断了的剑，剑意还没散。供一枚魂晶上峰，是替同道上香。" },
                { path: "res/xuhe", name: "墟核", from: "玄都外城（900–1000）", xh: 12, word: "玄都旧约镇了千年的墟核。压在剑炉底下，替山门镇一夜墟潮。" },
                { path: "res/xuchao_jing", name: "虚潮晶", from: "墟海（3000–3150）", xh: 20, word: "墟海龙骨缝里长出来的虚潮晶。护山剑阵缺的，正是这一味镇物。" }
            ],
            foes: [
                { path: "yujie/que", name: "无面朝臣·阙", fb: "玉阙崩阶", band: "1000–1150",
                  why: "玉阙崩阶上那位无面朝臣，守的是一个「位」字，不问位子上坐着的是谁。太微观守的是玄都旧约——守位的人最恨守约的人，他见你一次，便要问你一次：约，还作不作数？" },
                { path: "xuhai/piao", name: "槎主·漂", fb: "墟海", band: "3000–3150",
                  why: "墟海之东的沉槎都归漂管着。他在墟里捞走一件东西，墟潮便替他在诸山脚下挪一寸；玉京峰的护山剑阵年年薄一分，太微观查了八十年，查到根在他身上。" }
            ],
            zhiName: "一剑霜寒",
            zhiWhy: "玉京峰香堂正中供着一柄无鞘旧剑。掌门说，那是初代山主留下的：当年山门立约、守玄都、镇墟潮，剑先出鞘，约才落纸。香火积到阶，掌门便准你在战阵里喊一句师门的话——「一剑霜寒」，正是那柄旧剑的名字。",
            zhiDesc: function (n) {
                return "对当前对手斩一记必中必暴的剑，伤害 " + (1.1 + 0.25 * n).toFixed(2) + " 倍攻；此剑未夺命，剑意沉入腕底，自身得「剑心」6 秒，暴击率 +" + (6 + 3 * n) + "%。";
            },
            zhi: function (me, n) {
                const t = me.query_enemy();
                if (!t || t.hp <= 0) { me.notify("<hik>眼前没有可斩的对手。</hik>"); return false; }
                me.send_room("<hiy>「一剑霜寒」——太微观的剑不绕弯，剑锋起处，霜色先到。</hiy>");
                WORLD.COMBAT.hit(me, t, {
                    gj: me.gj * (1.1 + 0.25 * n), no_dodge: true, no_parry: true, attack_msg: "",
                    cirt: function () { return true; }
                });
                if (t.hp > 0) {
                    WORLD.COMBAT.buff(me, "xh_jianxin", "剑心", 6000, { bj_per: 6 + 3 * n }, {
                        desc: "法旨·一剑霜寒余韵：暴击率 +" + (6 + 3 * n) + "%",
                        start_msg: "<hiy>一剑未成，剑意反倒沉进了腕底。剑心：暴击率 +" + (6 + 3 * n) + "%，六息不散。</hiy>"
                    });
                }
                if (t.hp <= 0) WORLD.COMBAT.killCheck(me, t);
                return true;
            }
        },

        /* ------------------------------------------------------------------ */
        XUANQIU: {
            id: "XUANQIU", name: "玄丘书院",
            titles: ["抄经小童", "添香书生", "香室斋长", "奉书执礼", "青瓦香长"],
            words: [
                "山长掀了掀眼皮：「新来的，先替我把这炉香灰清了。」——书院的香火，从抄一页经、添一炷香起。",
                "书斋的灯油钱记到了你名下，门口那方「添香」的小木牌，也换成了你的字。",
                "藏书阁后那间香室归你管了。书页怕潮，香灰怕满——两样都交给你。",
                "山长亲手替你磨了一方小墨：「格物者，先格一炷香。」",
                "书院百年没换过的香案上，头一炷香，由你点。"
            ],
            gong: [
                { path: "res/mopo", name: "墨魄", from: "玄丘墨魇（620–760）", xh: 5, word: "墨海沉底的一团墨魄。书院的人说，墨是有魂的，烧起来比香还安静。" },
                { path: "res/shanyu_jian", name: "删余简", from: "汗青（4300–4450）", xh: 12, word: "被删书人裁去的半片竹简，上头那半个字还没死透——供上香案，让它有个去处。" },
                { path: "res/wuzi_shi", name: "无字石", from: "忘言（4600–4800）", xh: 20, word: "一块字被摩挲平了的卵石。书院最敬的就是这块石头：话说尽了，字也就没了。" }
            ],
            foes: [
                { path: "moyan/moyan", name: "墨魇", fb: "玄丘墨魇", band: "620–760",
                  why: "玄丘墨魇本是书院自家的事：藏书阁禁室里一卷旧书叫人翻散了，墨汁流了一地，养出了这东西。自家的字，得书院自己的人去舔干净。" },
                { path: "wangyan/mo", name: "忘言主·默", fb: "忘言", band: "4600–4800",
                  why: "忘言长廊里那位读经人只信一句：话一出口就错了。玄丘书院偏偏要格物、要注书、要把话说清楚——默在门上站了六百年，书院便跟他顶了六百年。" }
            ],
            zhiName: "格物",
            zhiWhy: "玄丘书院藏书阁上有块孤匾，只得两个字：「格物」。山长说过，格物不是把书读薄，是把眼前这东西看透：它的来路、它的破绽、它什么时候会慢下来。看透了，来势就慢半拍。香火够了，这两个字才肯借你用。",
            zhiDesc: function (n) {
                return (10 + 2 * n) + " 秒内减伤 +" + (12 + 3 * n) + "%、招架 +" + (6 + 3 * n) + "%，并立回内力 " + (10 + 3 * n) + "%。";
            },
            zhi: function (me, n) {
                const secs = 10 + 2 * n, sh = 12 + 3 * n, zj = 6 + 3 * n, mp = 10 + 3 * n;
                WORLD.COMBAT.buff(me, "xh_gewu", "格物", secs * 1000, { diff_sh_per: sh, zj_per: zj }, {
                    desc: "法旨·格物：减伤 +" + sh + "%，招架 +" + zj + "%",
                    start_msg: "<hiy>「格物」——万物有其理，看透了，来势就慢半拍。减伤 +" + sh + "%、招架 +" + zj + "%，" + secs + " 息。</hiy>"
                });
                WORLD.COMBAT.mp(me, me.max_mp * mp / 100);
                me.send_room("<hiy>丹田一暖，内力回涌 " + mp + "%。</hiy>");
                return true;
            }
        },

        /* ------------------------------------------------------------------ */
        CHIWU: {
            id: "CHIWU", name: "赤梧山",
            titles: ["挑炭学徒", "添香炉工", "香炉管事", "奉火执礼", "赤炉香主"],
            words: [
                "炉头丢给你一把铁钳：「新来的，去把炭添匀了，火不能断。」",
                "你那只铁钳换成了长柄的——赤梧山的规矩，钳子长了，才配往炉膛里多添一铲。",
                "三号炉归你照看。炭火不熄、风箱不哑，就算你把这官当明白了。",
                "山主从炉心夹出一块烧红的炭，往你面前一丢。你俯身接了，掌心烫起一串燎泡——他点头：「可以了。」",
                "赤梧山七座炉子的炭，先过你的手。山主说：「往后这座山的香，你说了算。」"
            ],
            gong: [
                { path: "res/chitong_jing", name: "赤铜精", from: "赤梧试炼洞（300–440）", xh: 5, word: "赤梧山自家炉里炼出来的一小块赤铜精，正好压炉。" },
                { path: "res/jiehuo_tan", name: "劫火炭", from: "劫火废京（1600–1800）", xh: 12, word: "劫火废京里烧了不知多少年还暖着的余炭。赤梧山的炉子，接得上这口火。" },
                { path: "res/chixin_tie", name: "赤心铁", from: "大冶（4150–4300）", xh: 20, word: "大冶炉心敲出来的赤心铁，敲上去没有回声——山主说，这样的铁，只配供在炉前。" }
            ],
            foes: [
                { path: "huozhong/fenzhu", name: "焚京旧主·余烬", fb: "劫火废京", band: "1600–1800",
                  why: "劫火废京那位旧主，把火当成烧城的东西使。赤梧山的炉火从不为烧城，只为把铁里的杂气逼出来。山主说，他烧一座城，用的不过是赤梧山一炉炭的力——这样的火，不该留给他。" },
                { path: "kunwu/kun", name: "铸山主·昆", fb: "昆吾山", band: "3150–3300",
                  why: "铸山主昆的手艺比赤梧山好。可他把铸出来的人都当铸件，坏了就回炉。赤梧山的炉子只回铁，不回人。" }
            ],
            zhiName: "炉火纯青",
            zhiWhy: "赤梧山的炉子有一句老话：火旺不旺，看烟；烟没了，才叫炉火纯青。山主说，人手上的功夫也一样——烧得最烈的时候，反倒听不见一点声响。香火到阶，才配把炉心那口真火请到自己身上。",
            zhiDesc: function (n) {
                return (8 + 2 * n) + " 秒内攻击 +" + (10 + 4 * n) + "%、攻速 +" + (6 + 2 * n) + "%。";
            },
            zhi: function (me, n) {
                const secs = 8 + 2 * n, gj = 10 + 4 * n, sd = 6 + 2 * n;
                WORLD.COMBAT.buff(me, "xh_luhuo", "炉火纯青", secs * 1000, { gj_per: gj, gjsd_per: sd }, {
                    desc: "法旨·炉火纯青：攻击 +" + gj + "%，攻速 +" + sd + "%",
                    start_msg: "<hig>「炉火纯青」——赤梧山的炉子烧到最旺时，没有烟，也没有声。攻击 +" + gj + "%、攻速 +" + sd + "%，" + secs + " 息。</hig>"
                });
                return true;
            }
        },

        /* ------------------------------------------------------------------ */
        YOUQUAN: {
            id: "YOUQUAN", name: "幽泉教",
            titles: ["引香小厮", "添香侍者", "香坛执事", "奉毒执礼", "幽泉香主"],
            words: [
                "分坛的风灯下，有人往你手里塞了一小撮香灰——幽泉教的香是苦的，闻久了，你就分得清谁是朋友。",
                "香坛边上多了一把你添香的铜匙。匙柄上刻着毒纹，越添越亮。",
                "外坛的香事记到了你名下：谁添了几炷、谁偷了懒，坛主也只看你递上去的簿子。",
                "教主从袖里摸出一枚黑玉香牌，拍了拍你的脸：「幽泉的香，供的不是佛，是命。」",
                "渊底那口万蛊香坛，往后由你守。教主只留下一句话：「别让它熄。」"
            ],
            gong: [
                { path: "res/xuelian_zi", name: "血莲子", from: "幽泉血莲池（720–840）", xh: 5, word: "血莲妖母莲心里结的籽。幽泉的香炉，少不了这一味引子。" },
                { path: "res/kuteng", name: "九叶苦藤", from: "西苑荒圃（1150–1300）", xh: 12, word: "西苑荒圃里唯一还活着的九叶苦藤。嚼一口苦进心里，才记得住幽冥的味道。" },
                { path: "res/mengze_lian", name: "梦泽莲", from: "云梦泽（2150–2300）", xh: 20, word: "云梦泽里一朵半开不开的梦泽莲。搁在香案上一夜，梦里就能看见渊底。" }
            ],
            foes: [
                { path: "xuelian/yaomu", name: "血莲妖母", fb: "幽泉血莲池", band: "720–840",
                  why: "幽泉血莲池里那株莲花，是初代幽泉教主拿自己的血浇出来的。传到现在，它不认教主了，只认血。教里拿它束手无策，便把这桩事交给门里人——自家的孽，总得有人替它收。" },
                { path: "xiyuan/hengwu", name: "司药女官·蘅芜", fb: "西苑荒圃", band: "1150–1300",
                  why: "西苑荒圃的司药女官拿活人作药引，还自诩是医。幽泉教使毒，却也守一句「不沾无辜」——她用活人种药，是把毒当佐料滥使，教里最看不上的就是这种人。" }
            ],
            zhiName: "万蛊回魂",
            zhiWhy: "幽泉教不祀神。香炉里烧的是一把苦藤、半钱蛊种——教主白阿九说，敬天敬地，不如敬自己的命长。香火到阶，坛主会给你一撮蛊种：撒出去，它自己会替你办事；它咬人的时候，也在替你养着命。",
            zhiDesc: function (n) {
                return "给场上所有敌人种下「法旨·蛊」：每 3 秒一跳真伤，共 4 跳；每跳为你回气血 " + (1 + 0.5 * n) + "%。每跳 " + (0.2 + 0.1 * n).toFixed(2) + " 倍攻。";
            },
            zhi: function (me, n) {
                const list = (WORLD.XZ && WORLD.XZ.enemies) ? WORLD.XZ.enemies(me, 6) : [];
                if (!list.length) { me.notify("<hik>场上没有活着的敌人，蛊无处可种。</hik>"); return false; }
                const per = me.gj * (0.2 + 0.1 * n);
                const hpPct = 1 + 0.5 * n;
                for (let i = 0; i < list.length; i++) {
                    WORLD.COMBAT.dot(list[i], me, {
                        id: "xh_wangu", name: "法旨·蛊", dmg: per, every: 3000, count: 4,
                        desc: "法旨·万蛊回魂：每三息蚀骨一回，共四回",
                        tick_msg: "<hir>$N袖口里忽然钻出一点黑，顺着脉门往上爬——万蛊回魂，又蚀了一回。</hir>",
                        on_tick: function (target2, k, from) {
                            if (from && from.hp > 0) WORLD.COMBAT.heal(from, from.max_hp * hpPct / 100);
                        }
                    });
                }
                me.send_room("<hir>「万蛊回魂」——幽泉教的东西从不与人正面相搏，它只等。</hir>");
                return true;
            }
        }
    };

    XH.ORDER = ["TAIWEI", "XUANQIU", "CHIWU", "YOUQUAN"];

    /* ---------------- 基础读写 ---------------- */

    XH.famOf = function (me) {
        if (!me || !me.family || !me.family.id) return null;
        return XH.FAM[me.family.id] || null;
    };

    XH.xh = function (me) { return (me && me.query_temp("xh", 0)) || 0; };

    XH.tierOf = function (me) {
        const v = XH.xh(me);
        let n = 0;
        for (let i = 0; i < XH.TIERS.length; i++) if (v >= XH.TIERS[i]) n = i + 1;
        return n;
    };

    /* 「二阶·执香弟子」/「门外」 */
    XH.tierWord = function (me) {
        const fam = XH.famOf(me);
        if (!fam) return "无门无派";
        const n = XH.tierOf(me);
        return n > 0 ? (n + "阶·" + fam.titles[n - 1]) : "门外";
    };

    /* 香火加数并结算升阶 */
    XH.add = function (me, n) {
        if (!n || !XH.famOf(me)) return;
        me.add_temp("xh", n);
        XH.checkup(me);
    };

    /* 香火到了门槛就升阶、发赏（每阶只发一次，xh_tier 记已到阶） */
    XH.checkup = function (me) {
        const fam = XH.famOf(me);
        if (!fam) return 0;
        const tier = XH.tierOf(me);
        let cur = me.query_temp("xh_tier", 0) || 0;
        if (tier <= cur) return 0;
        let upto = cur;
        for (let n = cur + 1; n <= tier; n++) {
            const m = XH.MILE[n];
            if (!m) break;
            me.set_temp("xh_tier", n);
            upto = n;
            const parts = [];
            if (m.ws) { me.add_obj("st/wudaoshi", m.ws); parts.push("悟道石 ×" + m.ws); }
            if (m.xj) { me.add_obj("st/xuanjing", m.xj); parts.push("玄晶 ×" + m.xj); }
            if (m.pt) { me.add_temp("wudao_pt", m.pt); parts.push("悟道点 ×" + m.pt); }
            if (m.title) {
                const t = fam.name + "·" + fam.titles[XH.TIERS.length - 1];
                me.add_title(t, "xianghuo");
                parts.push("称号「" + t + "」");
            }
            me.notify("<hiy>香火升阶：" + XH.tierWord(me) + "（" + n + " 阶）——" + fam.words[n - 1] + "</hiy>");
            me.notify("<wht>" + fam.name + "的赏格随之而来：" + parts.join("、") + "。</wht>");
        }
        return upto;
    };

    /* ---------------- 三条来路 ---------------- */

    /* 朝拜：每日一次，+8 */
    XH.bai = function (me) {
        const fam = XH.famOf(me);
        if (!fam) { me.notify("<hik>你尚未拜入山门，无处添香——先到各派掌门处「bai」入门。</hik>"); return false; }
        if (me.query_temp("xh_bai", 0)) { me.notify("<hik>今日的香已经添过了（每日一次）。明日五更香炉重开。</hik>"); return false; }
        me.set_temp("xh_bai", 1, UTIL.diff_time());
        XH.add(me, XH.DAILY);
        me.notify("<hiy>你在" + fam.name + "的香炉里添了一炷香。香火 +" + XH.DAILY + "，现存 " + XH.xh(me) + "。</hiy>");
        return true;
    };

    /* 找一样本门贡物：认 id / 全名 / 名字里带 */
    XH.findGong = function (fam, key) {
        if (!fam || !key) return null;
        key = String(key).trim();
        let i, g;
        for (i = 0; i < fam.gong.length; i++) {
            g = fam.gong[i];
            if (g.path === "res/" + key || g.path === key) return g;
        }
        for (i = 0; i < fam.gong.length; i++) {
            g = fam.gong[i];
            if (g.name === key) return g;
        }
        for (i = 0; i < fam.gong.length; i++) {
            g = fam.gong[i];
            if (key.length >= 2 && (g.name.indexOf(key) >= 0 || key.indexOf(g.name) >= 0)) return g;
        }
        return null;
    };

    /* 贡物：把本门认的贡物供入香炉；每日计入上限 XH.GONG_CAP */
    XH.gong = function (me, key, num) {
        const fam = XH.famOf(me);
        if (!fam) { me.notify("<hik>你尚未拜入山门，供了也没人收。</hik>"); return false; }
        if (!key) { me.notify("<wht>用法：</wht>xianghuo gong <贡物名> [数量]　（本门认：" + XH.gongNames(fam) + "）"); return false; }
        if (!num || num < 1) num = 1;
        const g = XH.findGong(fam, key);
        if (!g) { me.notify("<hik>" + fam.name + "不收「" + key + "」。本门认的三样是：" + XH.gongNames(fam) + "。</hik>"); return false; }
        const obj = me.find_obj_bypath(g.path);
        const have = (obj && obj.count) || 0;
        if (have < num) { me.notify("<hik>你的「" + g.name + "」不够（需 " + num + "，" + (have ? "现有 " + have : "身上没有") + "）。</hik>"); return false; }
        const used = me.query_temp("xh_gong_day", 0) || 0;
        const left = XH.GONG_CAP - used;
        if (left <= 0) { me.notify("<hik>今日贡物已计满 " + XH.GONG_CAP + " 香火——香炉满了，再多就是压炉，明日再来。</hik>"); return false; }
        const room = Math.floor(left / g.xh);      // 今日还能计入几件
        if (room <= 0) { me.notify("<hik>今日贡物还差 " + left + " 点到顶，一件「" + g.name + "」值 " + g.xh + "，已计不进去了。明日再供。</hik>"); return false; }
        const n = Math.min(num, room);
        me.remove_obj(obj, n);
        const add = n * g.xh;
        me.set_temp("xh_gong_day", used + add, UTIL.diff_time());
        XH.add(me, add);
        me.notify("<hiy>" + fam.name + "收下了「" + g.name + "」×" + n + "。" + g.word + "</hiy>");
        me.notify("<wht>香火 +" + add + "，现存 " + XH.xh(me) + "。今日贡物已计 " + (used + add) + "/" + XH.GONG_CAP + "。</wht>");
        if (n < num) me.notify("<wht>（今日贡物上限只容得下 " + n + " 件，余下的没动。）</wht>");
        return true;
    };

    XH.gongNames = function (fam) {
        const a = [];
        for (let i = 0; i < fam.gong.length; i++) a.push(fam.gong[i].name + "（+" + fam.gong[i].xh + "）");
        return a.join("、");
    };

    /* 除恶：MONSTER.die 后调用；命中的是本门宿敌才计 */
    XH.foeKey = function (v) {
        let p = String((v && v.path) || "");
        if (p.indexOf("npc/") === 0) p = p.substr(4);
        return p;
    };

    XH.on_kill = function (killer, victim) {
        if (!killer || !killer.is_player || !victim) return;
        const fam = XH.famOf(killer);
        if (!fam) return;
        const key = XH.foeKey(victim);
        let foe = null;
        for (let i = 0; i < fam.foes.length; i++) if (fam.foes[i].path === key) { foe = fam.foes[i]; break; }
        if (!foe) return;
        const cnt = killer.query_temp("xh_foe_day", 0) || 0;
        if (cnt >= XH.FOE_TIMES) {
            killer.notify("<wht>「" + foe.name + "」倒在你脚下——今日师门的这份工，你已经交足 " + XH.FOE_TIMES + " 回了。</wht>");
            return;
        }
        killer.set_temp("xh_foe_day", cnt + 1, UTIL.diff_time());
        XH.add(killer, XH.FOE_ADD);
        killer.notify("<hiy>你替" + fam.name + "了结了「" + foe.name + "」（今日第 " + (cnt + 1) + "/" + XH.FOE_TIMES + " 桩）：香火 +" + XH.FOE_ADD + "，现存 " + XH.xh(killer) + "。</hiy>");
    };

    /* ---------------- 法旨 ---------------- */

    XH.zhiLeft = function (me) {
        if (!XH.famOf(me)) return 0;
        const n = XH.tierOf(me);
        if (n < 1) return 0;
        return Math.max(0, XH.ZHI_PER_DAY - (me.query_temp("xh_zhi_day", 0) || 0));
    };

    /* 宣法旨：战中、阶位 ≥1、每日三次、2.5 秒余音 */
    XH.zhi = function (me) {
        if (!me || !me.is_player) return false;
        const fam = XH.famOf(me);
        if (!fam) { me.notify("<hik>你尚未拜入山门，没有法旨可宣。</hik>"); return false; }
        const n = XH.tierOf(me);
        if (n < 1) { me.notify("<hik>香火尚未入阶——先积到 " + XH.TIERS[0] + "，法旨才肯落到你手上。</hik>"); return false; }
        if (me.hp <= 0) return false;
        if (me.environment && me.environment.no_fight) { me.notify("<hik>此处禁绝争斗，法旨不便宣。</hik>"); return false; }
        if (!me.fight_type && !me.query_enemy()) { me.notify("<hik>「" + fam.zhiName + "」只在战斗中宣——香案前不喊阵。</hik>"); return false; }
        const used = me.query_temp("xh_zhi_day", 0) || 0;
        if (used >= XH.ZHI_PER_DAY) { me.notify("<hik>今日法旨已宣满 " + XH.ZHI_PER_DAY + " 次。香要一日一日地添，法旨也同理。</hik>"); return false; }
        if (me.query_temp("xh_zhi_cd", 0)) { me.notify("<hik>「" + fam.zhiName + "」的余音还没散，缓一息。</hik>"); return false; }
        if (!fam.zhi(me, n)) return false;
        me.set_temp("xh_zhi_cd", 1, XH.ZHI_CD);
        me.set_temp("xh_zhi_day", used + 1, UTIL.diff_time());
        me.notify("<wht>法旨「" + fam.zhiName + "」（" + n + " 阶）已宣。今日余 " + (XH.ZHI_PER_DAY - used - 1) + " 次。</wht>");
        return true;
    };

    /* ---------------- 钩子：击杀宿敌 ---------------- */

    function install() {
        const _die = MONSTER.prototype.die;
        MONSTER.prototype.die = function (killer) {
            const r = _die.call(this, killer);
            if (r !== false && killer && killer.is_player) {
                try { XH.on_kill(killer, this); } catch (e) { logErr("xh_kill", e); }
            }
            return r;
        };
    }

    const _prevLoaded = WORLD.on_resource_loaded;
    WORLD.on_resource_loaded = function () {
        if (_prevLoaded) _prevLoaded();
        install();
    };
})();