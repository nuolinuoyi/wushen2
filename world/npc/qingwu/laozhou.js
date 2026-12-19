/* 守台人老周 —— 叩玄台上的扫地老头，突破试炼的引路人。 */
this.inherits(NPC);
this.set({
    name: "老周", title: "叩玄台守台人", gender: 1, age: 58, per: 20, score: 10,
    desc: "青石台边坐着个扫地的老头，扫帚头磨得只剩几根竹丝，扫得却极认真，一帚一帚，不紧不慢。有人说他在这台上扫了三十年，从没见他把多少落叶扫下去。你走到台心站定，能听见石纹里传来极轻的嗡鸣——老周头也不抬，只道一句：「道行到了一定份上，就该来这台上问一问自己了。问不过的，修为就过不去。」"
});
/* 老周执教：不立山门、不收弟子，过路的人只要肯开口，他便肯教几手入门的绿/蓝谱功夫。 */
this.skill_map(
    ["force", 900], ["sword", 900], ["blade", 900], ["staff", 900], ["club", 900],
    ["unarmed", 900], ["dodge", 900], ["parry", 900], ["throwing", 900], ["whip", 900], ["bite", 900],
    ["qingming_jianjue", 820, "sword"], ["qingming_jianlan", 820, "sword"],
    ["liushuang_shisanjian", 820, "sword"], ["liushuang_jianzhen", 820, "sword"],
    ["duanyue_daofa", 820, "blade"], ["duanyue_liedao", 820, "blade"],
    ["canyue_kuaidao", 820, "blade"], ["canyue_shixin_dao", 820, "blade"],
    ["lieyun_qiangfa", 820, "staff"], ["lieyun_chuanxiao", 820, "staff"],
    ["zhenshan_gunfa", 820, "club"], ["zhenyue_fumogun", 820, "club"],
    ["kaibei_zhang", 820, "unarmed"], ["bengyue_zhang", 820, "unarmed"],
    ["yinfeng_zhua", 820, "unarmed"], ["youquan_shihun_zhua", 820, "unarmed"],
    ["langbei_shifa", 820, "bite"], ["huxiao_shihun", 820, "bite"],
    ["qingming_tuna", 820, "force"], ["taiwei_qingxin", 820, "force"],
    ["chiwu_liantijue", 820, "force"], ["chiwu_fenxuejing", 820, "force"],
    ["qingluan_bu", 820, "dodge"], ["qingluan_chengfeng", 820, "dodge"],
    ["youying_bu", 820, "dodge"], ["jiuyou_wuying_shen", 820, "dodge"],
    ["xuanqiu_shouyi", 820, "parry"], ["wanjuan_shubi", 820, "parry"],
    ["feiye_toulin", 820, "throwing"], ["xuanqiu_qijue", 820, "throwing"],
    ["fuling_suofa", 820, "whip"], ["youquan_fuling_suo", 820, "whip"]
);
this.on_teach = function (me, sk) {
    if (!me.query_temp("main_1")) {
        return me.notify_fail("老周头也不抬，扫帚在石面上沙沙地扫：「先把镇口里正的话听完了，再来找老朽。」");
    }
    var base = SKILL.get(sk);
    if (!base) return false;
    if (base.type !== SKILL_TYPES.BASE && base.grade > 2) {
        return me.notify_fail("老周把扫帚一横，笑了笑：「老朽就这点入门的粗浅功夫，贪多嚼不烂。往上走的路，去寻你自家师门。」");
    }
    return true;
};
