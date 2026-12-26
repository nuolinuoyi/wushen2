this.inherits(COMMAND);
this.command = "jinjie";
this.allow_state = true;
this.allow_fight = false;

/* 同脉进阶：同一谱系内，前一本修至火候后，可脱胎换骨为后一本。 */
this.CHAINS = {
    qingming_jianjue: "qingming_jianlan",
    qingming_jianlan: "taiwei_qingming_jing",
    taiwei_qingming_jing: "qingming_wentian_jian",
    liushuang_shisanjian: "liushuang_jianzhen",
    liushuang_jianzhen: "shuangtian_jimie_jian",
    duanyue_daofa: "duanyue_liedao",
    duanyue_liedao: "chiwu_duanyue_zhenjie",
    canyue_kuaidao: "canyue_shixin_dao",
    canyue_shixin_dao: "xueyue_wuhen",
    lieyun_qiangfa: "lieyun_chuanxiao",
    lieyun_chuanxiao: "chiwu_lieyun_qiangu",
    zhenshan_gunfa: "zhenyue_fumogun",
    zhenyue_fumogun: "qingtian_zhenyue_gun",
    kaibei_zhang: "bengyue_zhang",
    bengyue_zhang: "hantian_zhang",
    yinfeng_zhua: "youquan_shihun_zhua",
    youquan_shihun_zhua: "jiuyou_shihun_dian",
    langbei_shifa: "huxiao_shihun",
    huxiao_shihun: "taotie_tuntian_shi",
    taotie_tuntian_shi: "jiuyou_shitian",
    qingming_tuna: "taiwei_qingxin",
    taiwei_qingxin: "taiwei_zuowang_jing",
    taiwei_zuowang_jing: "taiwei_wenxin_pian",
    chiwu_liantijue: "chiwu_fenxuejing",
    chiwu_fenxuejing: "chiwu_bumieshen",
    qingluan_bu: "qingluan_chengfeng",
    qingluan_chengfeng: "xuanqiu_qingluan_dun",
    youying_bu: "jiuyou_wuying_shen",
    jiuyou_wuying_shen: "wuxiang_youying",
    xuanqiu_shouyi: "wanjuan_shubi",
    wanjuan_shubi: "xuanqiu_buer_yu",
    feiye_toulin: "xuanqiu_qijue",
    xuanqiu_qijue: "wanhua_guiyuan_qi",
    fuling_suofa: "youquan_fuling_suo",
    youquan_fuling_suo: "jiuyou_chanhun_suo",
    shuangtian_jimie_jian: "zhoutian_xingyun_jian",
    taiwei_wenxin_pian: "jieyu_buzhou_jing",
    chiwu_duanyue_zhenjie: "dameng_zhanchou_dao",
    hantian_zhang: "fuhai_fantian_zhang",
    qingtian_zhenyue_gun: "dinghai_hunyuan_gun",
    talin_xunfeng_bu: "xingyun_huanying_bu",
    liuxing_zhuiyue_zhen: "wanxiang_xingluo_qi",
    wanxiang_xingluo_qi: "yuding_xunxing_qi",
    liuguang_yinxi_jue: "taiqing_ningxi_jing",
    xuanqiu_buer_yu: "buzhou_yutian_jue",
    suoyue_qiankun_suo: "zhoutian_chanxing_suo",
    huxiao_shihun: "tunxu_shijie_jue",
    dinghai_hunyuan_gun: "taichu_dingzhu_gun",
    xingyun_huanying_bu: "lingxu_wuying_bu",
    dameng_zhanchou_dao: "jiejin_fentian_dao",
    fuhai_fantian_zhang: "taiyi_guixu_yin",
    tiaoyue_fenyun_qiang: "duanbo_dinglang_qiang",
    huifeng_luoyan_bu: "zoubi_linyuan_bu",
    qingyuan_shouxin_jue: "kouguan_shouye_jue",
    jiuyou_chanhun_suo: "qianxing_yinchao_suo",
    jiejiang_duanlan_jian: "caiyun_tingyu_jian",
    taiqing_ningxi_jing: "kouzhong_yangqi_pian",
    chuanxiao_lieyun_shou: "bahuang_kouque_shou",
    liuying_zhuihun_qiang: "doubing_huitian_qiang",
    bengshi_liebei_gun: "daohai_fanjiang_gun",
    yuding_xunxing_qi: "xuanji_yuheng_zhu",
    zhoutian_chanxing_suo: "futian_xidi_suo",
    buzhou_yutian_jue: "kunlun_zhenque_jue",
    doubing_huitian_qiang: "fenqiong_guanri_qiang",
    zhezhu_xianyu_biao: "yizi_luotian",
    kouguan_shouye_jue: "tianxin_shoulu_jue",
    duanbo_dinglang_qiang: "bailian_cuifeng_qiang",
    chunfeng_huayu_zhang: "chunqiu_bixiao_zhang",
    qianxing_yinchao_suo: "weibian_sanjue_suo",
    jiuyou_shihun_dian: "tunye_shideng_jue",
    zhaoye_fenguang_dao: "shouye_zhangeng_dao",
    daohai_fanjiang_gun: "dangtou_banghe_gun",
    bahuang_kouque_shou: "nianhua_yixiao_zhang",
    xuanji_yuheng_zhu: "tianlv_feigui",
    chiwu_lieyun_qiangu: "xuanlv_duanzui_qiang",
    kunlun_zhenque_jue: "taishang_buzheng_jing",
    taichu_dingzhu_gun: "dayan_hedao_gun",
    futian_xidi_suo: "tianxian_suo",
    zoubi_linyuan_bu: "xingcha_duhai_bu",
    xingcha_duhai_bu: "wangji_oubu",
    tongpao_dao: "wending_zhanchendao",
    tianxin_shoulu_jue: "zhaodan_jianxin_jing",
    weibian_sanjue_suo: "zhaodan_suo",
    zhaodan_suo: "jiuding_xuangang_suo",
    bailian_cuifeng_qiang: "wanren_chuanyun_qiang",
    kouzhong_yangqi_pian: "baoyi_wending_jing",
    tunye_shideng_jue: "pengding_tunyuan_jue",
    nianhua_yixiao_zhang: "wangji_wuxin_zhang",
    changgeng_zhui: "shijin_jue",
    xingcha_duhai_bu: "huijin_bu",
    zhending_jian_jing: "kongsang_jian",
    baoyi_wending_jing: "kongsang_yinsi_jing",
    shouye_zhangeng_dao: "bailu_zhandao",
    zhaodan_jianxin_jing: "chenglu_jianxin_jing",
    kongsang_jian: "taixu_yijian_jing",
    kongsang_yinsi_jing: "taixu_baoyi_jing",
    pengding_tunyuan_jue: "wuhe_tunxu_jue",
    jiuding_xuangang_suo: "wuhe_chansi_suo",
    dayan_hedao_gun: "dayan_wuliang_gun",
    tianxian_suo: "tianxian_wuji_suo"
};

this.check = function (me, oldId) {
    var BAL = WORLD.BAL;
    var nextId = this.CHAINS[oldId];
    if (!nextId) return { ok: false, msg: "「" + oldId + "」已至谱系尽头，无路可再进。" };
    var sk = me.skills && me.skills[oldId];
    if (!sk) return { ok: false, msg: "你并未修习这门武学。" };
    var nextBase = SKILL.get(nextId);
    if (!nextBase) return { ok: false, msg: "后一卷功法下落不明（数据缺失）。" };
    if (me.skills[nextId]) return { ok: false, msg: "你已习得「" + nextBase.name + "」，无需再进。" };
    if (nextBase.learn_condition && nextBase.learn_condition.skill) {
        for (var sk0 in nextBase.learn_condition.skill) {
            if (me.query_skill(sk0, 0) < nextBase.learn_condition.skill[sk0])
                return { ok: false, msg: "你的" + (SKILL.get(sk0) ? SKILL.get(sk0).name : sk0) + "火候未足（需 " + nextBase.learn_condition.skill[sk0] + " 层）。" };
        }
    }
    if (nextBase.on_learn && nextBase.on_learn(me) === false)
        return { ok: false, msg: "「" + nextBase.name + "」尚不肯认你为主，先去了却它开出的条件。" };
    var needSk = (nextBase.grade === 6) ? 900 : BAL.jinjieSkillLv;
    if (sk.level < needSk)
        return { ok: false, msg: "「" + SKILL.get(oldId).name + "」火候未足（需 " + needSk + " 层，现 " + sk.level + " 层）。" };
    var g = nextBase.grade;
    var needLv = BAL.jinjieLevel[g] || 200;
    if (me.level < needLv)
        return { ok: false, msg: "你的道行尚不足以承载「" + nextBase.name + "」（需 " + needLv + " 级）。" };
    var needCost = BAL.jinjieCost[g] || 5;
    var stones = me.find_obj_bypath("st/wudaoshi");
    var have = (stones && stones.count) || 0;
    if (have < needCost)
        return { ok: false, msg: "悟道石不足（需 " + needCost + " 枚，现有 " + have + " 枚）。" };
    return { ok: true, nextId: nextId, nextName: nextBase.name, needCost: needCost, stones: stones, nextColor: nextBase.color_name || "" };
};

this.enter = function (me, arg) {
    if (!me.skills) me.skills = {};
    if (!arg) {
        var out = [];
        out.push("<hig>—— 同脉进阶 ——</hig>");
        out.push("武学修至 " + WORLD.BAL.jinjieSkillLv + " 层后，可舍其形骸、纳其神髓，进阶为同谱系的下一卷。");
        out.push("进阶后原武学化去，新武学继承原功七成五火候；须耗悟道石，且道行需达品阶门槛。");
        var found = 0;
        for (var id in this.CHAINS) {
            if (!me.skills[id]) continue;
            found++;
            var r = this.check(me, id);
            var nb = SKILL.get(this.CHAINS[id]);
            out.push("· " + SKILL.get(id).name + "（" + me.skills[id].level + " 层） → " + nb.name + "：" + (r.ok ? "<hig>可进阶</hig>" : "<hik>" + r.msg + "</hik>"));
        }
        if (!found) out.push("你当前所习武学暂无同脉后继。");
        out.push("以 <wht>jinjie 武学id</wht> 进阶，例：<wht>jinjie qingming_jianjue</wht>。");
        for (var i = 0; i < out.length; i++) me.notify(out[i]);
        return;
    }
    var id = arg;
    /* 允许用武学名或 id */
    if (!SKILL.get(id)) {
        for (var sid in me.skills) {
            var b = SKILL.get(sid);
            if (b && b.name && b.name.indexOf(arg) > -1) { id = sid; break; }
        }
    }
    var r = this.check(me, id);
    if (!r.ok) return me.notify("<hik>" + r.msg + "</hik>");
    var oldLv = me.skills[id].level;
    var newLv = Math.max(1, Math.floor(oldLv * 0.75));
    /* 先扣悟道石 */
    me.remove_obj(r.stones, r.needCost);
    var oldName = SKILL.get(id).name;
    var ok = me.remove_skill(id);
    if (!ok) return me.notify("<hik>进阶失败：旧功无法化去，悟道石已还。</hik>");
    me.set_skill(r.nextId, newLv);
    var nb = SKILL.get(r.nextId);
    me.notify("<hiy>你散去「" + oldName + "」旧形，于同脉之中更进一步，习得「" + nb.name + "」（" + newLv + " 层）！</hiy>");
    me.notify("<wht>新武学需自行挂载：enable " + r.nextId + "。</wht>");
}