/* 金算盘 —— 观云渡百宝阁掌柜。 */
this.inherits(NPC);
this.set({
    name: "金算盘", title: "观云百宝阁掌柜", gender: 1, age: 44, per: 18, score: 10,
    desc: "百宝阁的朱漆柜台后头坐着个胖掌柜，一张圆脸上永远堆着笑，手里那把金算盘却拨得比谁都快。柜台上的货架一层层码着，从扫荡符到悟道石，从玄晶到各路材料，都贴着朱红的小标签。他见你进来，先不看货，只看你的鞋——鞋上有多少泥，他就知道你能出多少价。"
});
this.set_goods(
    "cash/saodang", "cash/saodang", "st/wudaoshi", "st/xuanjing", "st/yuanjing",
    "res/qingzhu_xin", "res/chenmu", "res/huhuo_dengxin", "res/chitong_jing",
    "res/chenmu", "drug/huixue", "drug/huiqi"
);
