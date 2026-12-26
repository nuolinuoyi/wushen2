/*
 * 连珠（v1.0）：招式相衔。
 *
 * 一门武学能教人怎么出招，教不了怎么「接招」——前一式的余势还没散，后一式从哪儿起，
 * 是另一个人、另一门功夫的事。青芜镇的老人管这个叫「连珠」：珠子一颗一颗单看都不稀奇，
 * 串起来才是一挂。
 *
 * 规则：一名玩家在 c.win 毫秒内先使「起手式」、再使「续招」，两式之间若真有可接之处，
 * 便生出一记【承接】——每一记承接的效果各不相同，写法各异，都是照着这两门功夫的脾性来的。
 * 承接只对玩家生效（NPC 不会串珠子）。同一条承接有独立冷却。
 *
 * 三记承接之内（15 秒里串起三珠）会引出【连珠三叠】：绝招威能 +12%、攻击 +6%，持续 12 秒。
 *
 * 数据在 COMBOS 里，一条一条手写；新加内容只需往数组里添，不必改引擎。
 */
(function () {
    const C = WORLD.COMBAT;
    const L = WORLD.LIANZHU = {};

    /* 这些工具都在 xz.js 里，而 xz.js 比本文件后加载——所以一律在调用时再取，不在文件开头取。 */
    function xzBuff(me, sid, name, ms, prop, desc) {
        if (WORLD.XZ) WORLD.XZ.buff(me, sid, name, ms, prop, desc);
    }
    function xzDebuff(t, sid, name, ms, prop, desc) {
        if (WORLD.XZ) WORLD.XZ.debuff(t, sid, name, ms, prop, desc);
    }
    function xzMark(t, sid, name, max, desc, prop) {
        if (WORLD.XZ) WORLD.XZ.mark(t, sid, name, max, desc, prop);
    }
    function xzGain(me, sid, name, max, desc) {
        if (WORLD.XZ) WORLD.XZ.gain(me, sid, name, max, desc);
    }


    /* 只在造成额外伤害时用；目标若因此断气，交给 killCheck 收尾 */
    function hit(me, t, mult, opt) {
        if (!t || t.hp <= 0) return 0;
        const par = Object.assign({ gj: me.gj * mult, attack_msg: "" }, opt || {});
        const sh = C.hit(me, t, par);
        if (t.hp <= 0) C.killCheck(me, t);
        return sh;
    }
    function healp(me, p) { if (me && me.hp > 0) C.heal(me, me.max_hp * p); }
    function mpp(me, p) { if (me) C.mp(me, me.max_mp * p); }

    /* 层次：1 顺手（起手就能试）、2 相生（中段）、3 通神（高段） */
    L.TIER = { 1: "顺手", 2: "相生", 3: "通神" };
    L.WINDOW = 9000;   // 记住上一式的时长上限（各条另有自己的 win，一律小于此值）

    L.COMBOS = [
        /* ---------------- 一档 · 顺手（0–2000 级这一段能试出来的东西） ---------------- */
        {
            id: "yinjian", name: "一气接剑", tier: 1,
            from: "qingming_tuna/yinqi", to: "qingming_jianjue/wenlu",
            win: 6000, cd: 9000, gist: "蓄势",
            hubs: "玄息·引气 → 剑诀·问路",
            why: "引气是把灵机往丹田里收，问路是把那口气往剑尖上送。收得足，送出去的那一点才不会散。",
            eff: "青冥剑意立刻再凝 2 层（连同问路自己凝的一层，一口气到 3 层）；回复 4% 内力；6 秒内命中 +8%。",
            text: "<hig>$N方才那一口灵机还没沉到底，剑已经递了出去——气自丹田上涌，顺着剑脊一路走到底，剑尖那点青冥霎时亮了一分。</hig>",
            solo: "<hig>那一口灵机在经脉里绕了一圈，落回剑上，剑身微微一热。</hig>",
            apply(me, t) {
                xzGain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
                xzGain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
                mpp(me, 0.04);
                xzBuff(me, "lz_yinjian", "一气", 6000, { mz_per: 8 }, "一气：灵机未散，剑走得更准");
            }
        },
        {
            id: "yingjian", name: "影里递剑", tier: 1,
            from: "youying_bu/qianxing", to: "qingming_jianjue/sandie",
            win: 5000, cd: 10000, gist: "暗袭",
            hubs: "遁身·潜行 → 剑诀·三叠",
            why: "潜行不是为了躲，是为了让人看不见你从哪儿来。剑从影子里出来，第一下最难挡。",
            eff: "追一记 45% 攻击的「影尾」（无视闪避）；目标 6 秒内命中再降 8%——他到这时还没找着你的方位。",
            text: "<hic>$N的身影还留在原处，剑却已经从$n侧后递出；三叠未尽，影子里又追出一剑，快得只看见一道白痕。</hic>",
            solo: "<hic>影子里追出一剑，收得干干净净，连风都没惊动。</hic>",
            apply(me, t) {
                hit(me, t, 0.45, { no_dodge: true });
                if (t && t.hp > 0) xzDebuff(t, "lz_yingdun", "失位", 6000, { mz_per: -8 }, "失位：还没找着对手的方位，出手全凭猜");
            }
        },
        {
            id: "chanbeng", name: "缠腕崩岳", tier: 1,
            from: "fuling_suofa/chanwan", to: "bengyue_zhang/bengyue",
            win: 5500, cd: 10000, gist: "控后重击",
            hubs: "索法·缠腕 → 拳掌·崩岳",
            why: "索缠住腕子，对方那只手就只剩半只的力气；这时候贴上去一记崩岳掌，他抬不起来，也卸不掉。",
            eff: "目标 6 秒内招架 -15%、攻击 -12%（腕上那圈还没松）；自身 6 秒内招架 +8%。",
            text: "<hiy>索头在$n腕上又收了一圈，$N顺势欺身，一掌崩在$n胸口——腕被缠着，那一掌竟半点没卸开。</hiy>",
            solo: "<hiy>索头收回掌心，腕上还留着一圈勒痕。</hiy>",
            apply(me, t) {
                if (t && t.hp > 0) xzDebuff(t, "lz_chanwan2", "缠腕未脱", 6000, { zj_per: -15, gj_per: -12 }, "缠腕未脱：腕上还缠着索，抬不起手");
                xzBuff(me, "lz_chanbeng", "索势", 6000, { zj_per: 8 }, "索势：索在手里，架子也跟着稳");
            }
        },
        {
            id: "liekai", name: "裂甲开山", tier: 1,
            from: "yinfeng_zhua/liejia", to: "duanyue_daofa/kaishan",
            win: 6000, cd: 10000, gist: "破防",
            hubs: "拳掌·裂甲 → 刀法·开山",
            why: "爪先撕开一道口子，刀才知道往哪儿落。护甲这东西，缝一开就不再是护甲了。",
            eff: "照破甲层数补一记（每层 16% 攻击，无视招架），再把破甲压深一层（上限 5 层）。",
            text: "<hir>$N的刀顺着方才那几道爪痕劈进去，甲叶像被撬开的木箱一样翻开——一记开山，砸的正是最薄的那处。</hir>",
            solo: "<hir>刀锋从旧痕上抹过，甲屑簌簌落了一地。</hir>",
            apply(me, t) {
                if (!t || t.hp <= 0) return;
                const n = Math.max(1, C.count(t, "armor_break"));
                hit(me, t, 0.16 * n, { no_parry: true });
                if (t.hp > 0) xzMark(t, "armor_break", "破甲", 5, "甲胄碎裂：每层降低防御", { fy_per: -8 });
            }
        },
        {
            id: "tabiguan", name: "踏壁贯日", tier: 1,
            from: "zoubi_linyuan_bu/tabi", to: "lieyun_qiangfa/guanri",
            win: 5000, cd: 9000, gist: "借势",
            hubs: "遁身·踏壁 → 枪诀·贯日",
            why: "踏壁那一下把整个人送到了枪尖上，脚底的力道还没泄，枪就该这时候出去。",
            eff: "补一记 30% 攻击的追刺；6 秒内命中 +10%、攻击 +8%（壁上借来的那口气还在）。",
            text: "<hiy>$N一脚蹬在壁上，人在半空折了个身，枪随人落——贯日之后又追一刺，枪尖上的力道是墙给的。</hiy>",
            solo: "<hiy>枪尖在壁上一点，借力落回原处，衣角还在飘。</hiy>",
            apply(me, t) {
                hit(me, t, 0.3);
                xzBuff(me, "lz_tabi", "借壁", 6000, { mz_per: 10, gj_per: 8 }, "借壁：脚下的力道还没散，枪更沉、更准");
            }
        },
        {
            id: "shubibingbi", name: "书壁秉笔", tier: 1,
            from: "wanjuan_shubi/shubi", to: "chunqiu_bixiao_zhang/bingbi",
            win: 6000, cd: 11000, gist: "削骨",
            hubs: "格御·书壁 → 拳掌·秉笔",
            why: "书壁是把万卷的道理压在心口，秉笔是把道理落到人身上。心里先有那一卷，落笔才不犹豫。",
            eff: "秉笔这一掌把【削】直接推到 3 层满；目标 6 秒内无法回气；自身 8 秒内减伤 +8%。",
            text: "<hiy>$N掌心还带着方才读卷时的那点静气，一掌直书过去，笔锋比平时重了三分——$n身上那层青皮，一划到底。</hiy>",
            solo: "<hiy>指尖在袖口虚划一笔，像在空简上落了个字。</hiy>",
            apply(me, t) {
                xzBuff(me, "lz_shubi2", "静气", 8000, { diff_sh_per: 8 }, "静气：心口压着万卷，挨打也稳");
                if (!t || t.hp <= 0) return;
                let guard = 0;
                while (C.count(t, "xz_xue") < 3 && guard++ < 4) {
                    C.stack(t, "xz_xue", "削", 3, { prop: { fy_per: -4, ds_per: -3 }, desc: "削：青皮被刮，每层防御-4%、闪避-3%", duration: 12000 });
                }
                t.add_status({
                    id: "heal_ban", name: "削笔", duration: 6000, downside: true, no_diff: true, override: 2,
                    start_msg: "$n身上那道新添的削痕一直收不了口，气血怎么也凝不上来。"
                });
            }
        },

        /* ---------------- 二档 · 相生（2000–4500 级这一段） ---------------- */
        {
            id: "guishao", name: "归鞘凝息", tier: 2,
            from: "taiwei_qingming_jing/guiqiao", to: "taiqing_ningxi_jing/ningxi",
            win: 6500, cd: 12000, gist: "引流",
            hubs: "剑诀·归鞘 → 玄息·凝息",
            why: "剑归鞘时气往回走，正赶上凝息往里收——两条道走的是同一股气，赶上这一瞬，收得比平时满。",
            eff: "立刻再凝 2 层剑意、回复 8% 内力；12 秒内攻击 +8%（剑气在息里养着）。",
            text: "<hig>剑才入鞘，$N的气息便已调匀；一线剑意没随剑回鞘，反倒顺着经脉沉进丹田，把那口息养得更厚。</hig>",
            solo: "<hig>鞘口一合，那线剑意顺着腕子沉进了丹田。</hig>",
            apply(me) {
                xzGain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
                xzGain(me, "sword_intent", "剑意", 9, "青冥剑意：每层为后续绝招蓄势");
                mpp(me, 0.08);
                xzBuff(me, "lz_jianxi", "剑息", 12000, { gj_per: 8 }, "剑息：剑气养在息里，出手更沉");
            }
        },
        {
            id: "huidu", name: "灰里藏毒", tier: 2,
            from: "huijin_bu/yanghui", to: "youquan_shihun_zhua/shihun",
            win: 6000, cd: 12000, gist: "显毒",
            hubs: "遁身·扬灰 → 拳掌·蚀魂",
            why: "扬灰是把地上的灰烬掀起一片，遮眼，也把先前拍进去的毒一起扬起来。毒本就在血里，缺的只是这一口灰。",
            eff: "蚀魂的毒当场多烧两跳（每跳 22% 攻击）；目标 8 秒内命中 -10%。",
            text: "<hir>灰末在$n眼前炸开，$N一爪探进去——本来只隐隐作痛的旧伤，被这一口灰激得整条手臂都黑了。</hir>",
            solo: "<hir>灰落回地面，指缝里还沾着一点洗不掉的青黑。</hir>",
            apply(me, t) {
                if (!t || t.hp <= 0) return;
                C.dot(t, me, {
                    id: "lz_duyan_dot", name: "蚀骨灰毒", dmg: Math.round(me.gj * 0.22), every: 5000, count: 2,
                    desc: "灰末混着旧毒进了血，一阵阵往骨头里钻", tick_msg: "<hir>$N血里的灰毒又翻上来一层，筋络像被人拿指甲刮过。</hir>"
                });
                xzDebuff(t, "lz_duyan", "灰迷", 8000, { mz_per: -10 }, "灰迷：眼里进了灰，看不真切");
            }
        },
        {
            id: "luochaduo", name: "落槎夺星", tier: 2,
            from: "xingcha_duhai_bu/luocha", to: "zhoutian_chanxing_suo/chanrao",
            win: 6000, cd: 12000, gist: "叠星",
            hubs: "遁身·落槎 → 索法·缠绕",
            why: "落槎那一撞踩的是星槎的势，缠上去的索便顺着那股势多绕两圈——星索这东西，起头靠的是身法。",
            eff: "星索多缠 2 道（合计到 4 道）；回复 4% 内力。",
            text: "<hig>$N自槎上一点借力，索头跟着身势抛出去，绕了两圈还不够，又在$n臂上多绕一圈——星索一道压一道，像把星子串起来了。</hig>",
            solo: "<hig>索在手里盘了两圈，索头那点星芒一闪即灭。</hig>",
            apply(me, t) {
                mpp(me, 0.04);
                if (!t || t.hp <= 0) return;
                xzMark(t, "xingsuo", "星索", 5, "星索：星线缠身，出手迟滞、受索法伤害加深");
                xzMark(t, "xingsuo", "星索", 5, "星索：星线缠身，出手迟滞、受索法伤害加深");
            }
        },
        {
            id: "yinxiwanhua", name: "引息万化", tier: 2,
            from: "liuguang_yinxi_jue/yinxi", to: "wanhua_guiyuan_qi/wanhua",
            win: 6500, cd: 13000, gist: "补段",
            hubs: "玄息·引息 → 器诀·万化",
            why: "万化齐发时手是空的，气是虚的；引息把内力先垫上，那些器便多飞几枚出来。",
            eff: "补足三段器击（每段 26% 攻击，无视招架）——万化不止三五枚，这一回是漫天。",
            text: "<hiy>器影散尽，$N掌心的气还没收；指缝里又飞出三枚，一枚比一枚快，追着$n的退路去。</hiy>",
            solo: "<hiy>三枚器影自指缝里追出，钉进墙里，尾羽还在颤。</hiy>",
            apply(me, t) {
                for (let i = 0; i < 3; i++) {
                    if (!t || t.hp <= 0) break;
                    hit(me, t, 0.26, { no_parry: true });
                }
            }
        },
        {
            id: "bailujianxin", name: "白露鉴心", tier: 2,
            from: "bailu_chuanlin_qiang/zhanlu", to: "chenglu_jianxin_jing/jianxin",
            win: 7000, cd: 13000, gist: "续露",
            hubs: "枪诀·沾露 → 格御·鉴心",
            why: "同一门「露」的功夫：枪尖上沾的那点露，正好拿来洗一洗心里的镜。露未尽，镜就还是亮的。",
            eff: "回复 6% 气血；9 秒内招架 +12%（露水在剑上没干）。",
            text: "<hiw>枪尖上带回来的那点露，被$N两指抹到了腕间；凉意顺着脉一路上去，$n那一记反扑，被稳稳地架在了外面。</hiw>",
            solo: "<hiw>露水在腕上抹开，凉得很清。</hiw>",
            apply(me) {
                healp(me, 0.06);
                xzBuff(me, "lz_lushui", "露未干", 9000, { zj_per: 12 }, "露未干：腕上凉意还在，架子更稳");
            }
        },
        {
            id: "tongpaochuanxiao", name: "同袍穿霄", tier: 2,
            from: "tongpao_dao/pijia", to: "chuanxiao_lieyun_shou/chuanxiao",
            win: 6000, cd: 12000, gist: "裂口",
            hubs: "刀法·劈甲 → 拳掌·穿霄",
            why: "刀在甲上开了一道缝，拳才好往缝里穿。穿霄手不认甲，只认那道缝。",
            eff: "按「裂」再补一记（25% 攻击）；目标 8 秒内防御 -12%、减伤 -8%；「裂」再深一层。",
            text: "<hir>$N五指并拢，顺方才那道刀口直穿进去——甲还在，缝更宽了，血从缝里渗出来。</hir>",
            solo: "<hir>指尖在甲片上敲了敲，那声音是空的。</hir>",
            apply(me, t) {
                hit(me, t, 0.25);
                if (!t || t.hp <= 0) return;
                xzDebuff(t, "lz_liekou", "裂口", 8000, { fy_per: -12, diff_sh_per: -8 }, "裂口：甲缝被撑开，护不住里头");
                xzMark(t, "tp_lie", "裂", 3, "裂：甲缝被刀锋一寸寸剖开，每层防御-5%、减伤-3%", { fy_per: -5, diff_sh_per: -3 });
            }
        },
        {
            id: "gengloukouguan", name: "更漏叩关", tier: 2,
            from: "shouye_zhangeng_dao/qigeng", to: "kouguan_shouye_jue/kouguan",
            win: 6500, cd: 13000, gist: "封招",
            hubs: "刀法·起更 → 格御·叩关",
            why: "守夜的人记更漏，叩关的人听更漏。起更的刀声一响，叩关那一下扣的就不只是门，还有人的丹田。",
            eff: "目标 2.5 秒内使不出绝招；自身 6 秒内减伤 +8%。",
            text: "<hiy>刀背在$n腕上一磕，$N顺势一记叩关，正点在丹田外侧——$n刚要起的那一手，被这一下扣在了半路。</hiy>",
            solo: "<hiy>指节在门框上叩了一下，声音很实。</hiy>",
            apply(me, t) {
                xzBuff(me, "lz_shouye2", "守夜", 6000, { diff_sh_per: 8 }, "守夜：更还没打完，人不能松");
                if (!t || t.hp <= 0) return;
                t.add_status({
                    id: "seal_pfm", name: "封招", duration: 2500, downside: true, no_diff: true, override: 2,
                    start_msg: "$n丹田外侧一麻，刚要提起来的那口气散了，绝招使不出来。"
                });
            }
        },
        {
            id: "dingyuanbaoyi", name: "定辕抱一", tier: 2,
            from: "taichu_dingzhu_gun/dingyuan", to: "taixu_baoyi_jing/baoyi",
            win: 6500, cd: 12000, gist: "双资源",
            hubs: "棍法·定辕 → 玄息·抱一",
            why: "定辕是把棍尾钉进地里，抱一是把气抱回身里。一个钉住外头，一个收住里头，两下里同时做，才叫「一」。",
            eff: "「一」多凝 1 层（合计 3 层）；8 秒内减伤 +8%。",
            text: "<hiw>棍尾顿地那一声还没散，$N已把气收回丹田——外头钉住了，里头也抱住了，整个人像一根柱子。</hiw>",
            solo: "<hiw>棍尾在地上点了点，气顺着棍身收回来。</hiw>",
            apply(me) {
                C.selfStack(me, "tx_yi", "一", 4, { prop: { fy_per: 4, diff_sh_per: 3, gj_per: 3 }, duration: 16000, desc: "一：气抱成一团，攻守俱增" });
                xzBuff(me, "lz_dingyuan2", "钉地", 8000, { diff_sh_per: 8 }, "钉地：脚下钉住了，挨打也不动");
            }
        },
        {
            id: "huxiaozhending", name: "虎啸镇顶", tier: 2,
            from: "huxiao_shihun/huxiao", to: "zhenshan_gunfa/zhending",
            win: 6000, cd: 12000, gist: "控延长",
            hubs: "噬诀·虎啸 → 棍法·镇顶",
            why: "虎啸震的是耳与胆，镇顶砸的是天灵盖。耳朵还没回神，脑袋上就挨了一记——这两下接得极顺。",
            eff: "镇顶的忙乱延长到 3.2 秒；目标 6 秒内命中 -8%。",
            text: "<hiy>啸声还在$n耳里打转，一棍已经从头顶落下；$n眼前一黑，脚下却没倒——只是站着发怔。</hiy>",
            solo: "<hiy>棍风扫过，屋梁上的灰簌簌落下来。</hiy>",
            apply(me, t) {
                if (!t || t.hp <= 0) return;
                t.add_status({
                    id: "xz_lz_zhending", name: "镇顶", duration: 3200, is_busy: true, no_diff: true, override: 2,
                    start_msg: "$n被这一棍砸得眼前发黑，手脚都不听使唤。"
                });
                xzDebuff(t, "lz_huxiao2", "耳鸣", 6000, { mz_per: -8 }, "耳鸣：啸声还在耳朵里转，看不准也听不准");
            }
        },

        /* ---------------- 三档 · 通神（4500 级以上） ---------------- */
        {
            id: "xueyuezhaodan", name: "血月照胆", tier: 3,
            from: "xueyue_wuhen/xueyue", to: "zhaodan_jianxin_jing/zhaoying",
            win: 6500, cd: 15000, gist: "反震",
            hubs: "刀法·血月临 → 格御·照影",
            why: "血月那一刀带走的是别人的血，照胆这一掌照的是自己的胆。血光映在镜上，镜就不只是照人，还能弹回去。",
            eff: "8 秒内反震 22% 所受伤害（触发一次即散）；回复 5% 气血。",
            text: "<hir>刀上的血还没干，$N翻掌一照——镜面映出的不是$n的脸，是一片血色；这一照，把方才吸来的那口血也烧成了护身的光。</hir>",
            solo: "<hir>掌心一翻，映出一片血色，转瞬又暗下去。</hir>",
            apply(me) {
                healp(me, 0.05);
                me.add_status({
                    id: "lz_xueyue_ref", name: "血月照胆", duration: 8000,
                    desc: "血月照胆：8秒内反震 22% 所受伤害（一次）"
                });
                me.set_temp("reflect", { pct: 0.22, id: "lz_xueyue_ref" });
            }
        },
        {
            id: "juechenwenxin", name: "绝尘问心", tier: 3,
            from: "wending_zhanchendao/juechen", to: "baoyi_wending_jing/wenxin",
            win: 6500, cd: 14000, gist: "回守",
            hubs: "刀法·绝尘 → 玄息·问心",
            why: "同是问鼎一脉：刀问的是外头的尘，心问的是里头的自己。刀把人劈开一道口子，正好借这道口子问一句。",
            eff: "「一」多凝 1 层；回复 6% 气血；8 秒内防御 +10%。",
            text: "<hiw>刀势收在半空，$N忽然静了一瞬——那一问落下去，比刀还重；$n闷哼退开，$N的气息却稳住了。</hiw>",
            solo: "<hiw>刀光敛尽，心口那点动静也平了。</hiw>",
            apply(me) {
                C.selfStack(me, "wd_yi", "一", 3, { prop: { fy_per: 3, diff_sh_per: 3, gj_per: 2 }, duration: 16000, desc: "一：气收成团，守得更死" });
                healp(me, 0.06);
                xzBuff(me, "lz_juechen2", "问鼎", 8000, { fy_per: 10 }, "问鼎：心定了，架子也定");
            }
        },
        {
            id: "tianjintianqing", name: "天烬天倾", tier: 3,
            from: "jiejin_fentian_dao/tianjin", to: "jieyu_buzhou_jing/tianqing",
            win: 7000, cd: 16000, gist: "焚薪",
            hubs: "刀法·天烬无量 → 玄息·天倾",
            why: "天烬是把残烬烧到极处，天倾是拿劫灰去掀天。烬与灰本是一物，一头烧尽，一头压下来。",
            eff: "照残烬层数补一记（每层 28% 攻击，无视招架）；目标再中 3 跳【残烬灼】（每跳 20% 攻击）。",
            text: "<hir>刀上火气冲天而起，$N却把这股火往下一按——残烬压成劫灰，灰里裹着火，整片天塌下来压在$n身上。</hir>",
            solo: "<hir>火气被压回掌心，掌心一片滚烫。</hir>",
            apply(me, t) {
                if (!t || t.hp <= 0) return;
                const n = Math.max(1, C.count(me, "canjin"));
                hit(me, t, 0.28 * n, { no_parry: true });
                if (t.hp > 0) {
                    C.dot(t, me, {
                        id: "lz_tianjin_dot", name: "残烬灼", dmg: Math.round(me.gj * 0.2), every: 5000, count: 3,
                        desc: "残烬贴在皮肉上烧，扑不灭", tick_msg: "<hir>$N身上那点残烬又亮了一下，皮肉焦了一小块。</hir>"
                    });
                }
            }
        },
        {
            id: "jiehuozhezhou", name: "劫火折柱", tier: 3,
            from: "jieyu_buzhou_jing/jiehuo", to: "buzhou_yutian_jue/zhezhou",
            win: 7000, cd: 16000, gist: "以守为攻",
            hubs: "玄息·劫火炼身 → 格御·折柱",
            why: "炼身是把烧过来的火收成劫灰，折柱是拿这具身子去撞。守到极处，本来就是一种攻。",
            eff: "补一记 35% 攻击的重压（无视招架）；按劫灰层数回复气血（每层 1.5%）。",
            text: "<hiy>$N半边身子还裹在劫火里，肩头一沉，直直朝$n撞了过去——这一撞没有招式，只是一副烧过很多回的身子。</hiy>",
            solo: "<hiy>肩头的火苗被自己按灭了，皮肉上多了一层薄灰。</hiy>",
            apply(me, t) {
                const n = Math.max(1, C.count(me, "jiehui"));
                hit(me, t, 0.35, { no_parry: true });
                healp(me, Math.min(0.12, 0.015 * n));
            }
        },
        {
            id: "zhuixingxingcan", name: "坠星星残", tier: 3,
            from: "zhoutian_xingyun_jian/zhuixing", to: "xingyun_huanying_bu/xingcan",
            win: 6500, cd: 14000, gist: "续痕",
            hubs: "剑诀·坠星 → 遁身·星残",
            why: "星落下来的时候，残影还在天上；坠星落完了，星屑才刚开始往下掉——这两样本就是一件事的两头。",
            eff: "目标再叠 2 层【星痕】；8 秒内自身命中 +12%（星屑引路）。",
            text: "<hiw>星落之后，天上还留着一线没散的白；$N踩着那线白退开，星屑顺着影子落下，全落在$n身上。</hiw>",
            solo: "<hiw>星屑落在肩头，凉了一下就没了。</hiw>",
            apply(me, t) {
                xzBuff(me, "lz_xingcan2", "星引", 8000, { mz_per: 12 }, "星引：天上还留着一线白，替你指着人");
                if (!t || t.hp <= 0) return;
                xzMark(t, "xinghen", "星痕", 9, "星痕：星力入体，越叠越重，可被坠星引爆");
                xzMark(t, "xinghen", "星痕", 9, "星痕：星力入体，越叠越重，可被坠星引爆");
            }
        },
        {
            id: "zuojianguixu", name: "破茧归墟", tier: 3,
            from: "wuhe_chansi_suo/zuojian", to: "taiyi_guixu_yin/guixu",
            win: 7000, cd: 16000, gist: "破防",
            hubs: "索法·作茧 → 拳掌·归墟印",
            why: "茧一破，里头的东西就全落进墟里了。作茧困人，归墟收人——一放一收，中间只隔一口气。",
            eff: "目标 10 秒内防御 -15%、减伤 -10%；自身 8 秒内攻击 +10%。",
            text: "<hir>缠丝绷到极处，一声轻响尽数崩开；$N掌心那枚墟印随之按落——茧破了，里头那点生气也跟着塌下去。</hir>",
            solo: "<hir>指间还缠着一缕断丝，稍一用力就化成了灰。</hir>",
            apply(me, t) {
                xzBuff(me, "lz_pojian2", "破茧", 8000, { gj_per: 10 }, "破茧：茧一破，出手就没了顾忌");
                if (!t || t.hp <= 0) return;
                xzDebuff(t, "lz_guixu2", "墟气侵体", 10000, { fy_per: -15, diff_sh_per: -10 }, "墟气侵体：护身的东西一点点塌下去");
            }
        },
        {
            id: "lielvquanxue", name: "列律劝学", tier: 3,
            from: "xuanlv_duanzui_qiang/lielv", to: "wanjuan_shubi/quanxue",
            win: 6500, cd: 15000, gist: "削志",
            hubs: "枪诀·列律 → 格御·劝学",
            why: "列律是把罪名一条条列出来，劝学是把道理一句句说给人听。先列罪，再讲理，被讲的人抬不起头。",
            eff: "「罪」再叠 1 层；目标 8 秒内命中 -10%、攻击 -8%（这一番道理听得他手都软了）。",
            text: "<hiw>枪尖在地上划出几道律条，$N却不打了，只把那些条陈一句一句念给$n听——念到第三句，$n的枪先垂了下去。</hiw>",
            solo: "<hiw>枪尖在地上划了半行字，又拿鞋底抹了。</hiw>",
            apply(me, t) {
                if (!t || t.hp <= 0) return;
                xzMark(t, "xuanlv_zui", "罪", 4, "罪：罪名一条条列在身上，防御与减伤俱降", { fy_per: -5, diff_sh_per: -3 });
                xzDebuff(t, "lz_quanxue2", "心怯手软", 8000, { mz_per: -10, gj_per: -8 }, "心怯手软：道理听得心里发虚，出手也没了力气");
            }
        }
    ];

    L.byId = {};
    L.byTo = {};
    for (let i = 0; i < L.COMBOS.length; i++) {
        const c = L.COMBOS[i];
        c.no = i + 1;
        L.byId[c.id] = c;
        if (!L.byTo[c.to]) L.byTo[c.to] = [];
        L.byTo[c.to].push(c);
    }

    L.doneCount = function (me) {
        if (!me || !me.query_temp) return 0;
        let n = 0;
        for (let i = 0; i < L.COMBOS.length; i++) {
            if (me.query_temp("lz_ok_" + L.COMBOS[i].id, 0)) n++;
        }
        return n;
    };

    const MILE = [
        { n: 5, note: "手上开始有「串」的意思了" },
        { n: 10, note: "两门功夫之间，你已经能自己找缝隙" },
        { n: 15, note: "招式不再是一招一招，是一条线" },
        { n: 22, note: "珠子成挂" }
    ];

    L.milestone = function (me) {
        const done = L.doneCount(me);
        for (let i = 0; i < MILE.length; i++) {
            const m = MILE[i];
            if (done < m.n || me.query_temp("lz_mile_" + m.n, 0)) continue;
            me.set_temp("lz_mile_" + m.n, 1);
            if (m.n === 5) {
                me.add_obj("st/wudaoshi", 2);
                me.add_obj("st/xuanjing", 300);
                me.notify("<hiy>【连珠·" + m.n + " 式】" + m.note + "。悟道石 +2，玄晶 +300。</hiy>");
            } else if (m.n === 10) {
                me.add_temp("wudao_pt", 1);
                me.add_obj("st/wudaoshi", 3);
                me.notify("<hig>【连珠·" + m.n + " 式】" + m.note + "。悟道点 +1，悟道石 +3。</hig>");
            } else if (m.n === 15) {
                me.add_obj("st/wudaoshi", 4);
                me.add_obj("st/xuanjing", 900);
                me.notify("<hig>【连珠·" + m.n + " 式】" + m.note + "。悟道石 +4，玄晶 +900。</hig>");
            } else {
                me.add_temp("wudao_pt", 2);
                me.add_obj("st/xuanjing", 2400);
                if (!me.query_title("lianzhu")) {
                    me.add_title("连珠成串", "lianzhu");
                    me.notify("<hiw>二十二式尽数串起——从此你出手，旁人看见的不是一招一招，是一挂珠子落下来。称号「连珠成串」已入你名下；悟道点 +2，玄晶 +2400。</hiw>");
                }
            }
        }
    };

    L.fire = function (me, target, c, lv) {
        me.set_temp("lz_cd_" + c.id, 1, c.cd);
        if (target && target.hp > 0) me.send_room(c.text, target);
        else me.send_room(c.solo);
        try {
            c.apply(me, target, lv || 1);
        } catch (e) {
            if (WORLD.LOG) WORLD.LOG.error && WORLD.LOG.error("lianzhu " + c.id + ": " + e.message);
        }
        const first = !me.query_temp("lz_ok_" + c.id, 0);
        if (first) {
            me.set_temp("lz_ok_" + c.id, 1);
            me.notify("<hig>【连珠·" + c.name + "】" + c.eff + "（已串 " + L.doneCount(me) + "/" + L.COMBOS.length + "）</hig>");
        }
        const zhu = me.add_temp("lz_zhu", 1, 15000);
        if (zhu >= 3) {
            me.remove_temp("lz_zhu");
            xzBuff(me, "lz_sanzhu", "连珠三叠", 12000, { pfm_per: 12, gj_per: 6 }, "连珠三叠：三式相衔，绝招威能+12%、攻击+6%");
            me.notify("<hiw>三式相衔，气脉贯通——【连珠三叠】。</hiw>");
        }
        L.milestone(me);
    };

    /* 绝招落地后调用：先看能不能接上，再把这一式记成「上一式」 */
    L.on_use = function (me, target, skill, pfm, lv) {
        if (!me || !me.is_player || !me.query_temp || !skill || !pfm) return;
        const key = skill + "/" + pfm;
        const prev = me.query_temp("lz_prev");
        const at = me.query_temp("lz_prev_at", 0);
        if (prev && at) {
            const gap = Date.now() - at;
            const list = L.byTo[key];
            if (list) {
                for (let i = 0; i < list.length; i++) {
                    const c = list[i];
                    if (c.from !== prev) continue;
                    if (gap > c.win) continue;
                    if (me.query_temp("lz_cd_" + c.id, 0)) continue;
                    L.fire(me, target, c, lv);
                    break;
                }
            }
        }
        me.set_temp("lz_prev", key, L.WINDOW);
        me.set_temp("lz_prev_at", Date.now(), L.WINDOW);
    };
})();
