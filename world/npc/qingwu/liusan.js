/* 柳三娘 —— 青芜药铺掌柜。 */
this.inherits(NPC);
this.set({
    name: "柳三娘", title: "青芜药铺掌柜", gender: 2, age: 36, per: 27, score: 10,
    desc: "柜台后头的柳三娘一手攥着戥子，一手拿蒲扇轻轻扇着药罐底下的火。她眉眼利落，说话也利落：「回血丹三枚一包，回气丹五枚一包，钱不够的，拿竹心、沉木来抵也行。」药铺里常年飘着一股苦香，她那身洗得干净的青布围裙上，袖口总沾着一圈洗不掉的药渍。"
});
this.set_goods(
    "drug/huixue", "drug/huixue", "drug/huixue", 
    "drug/huiqi", "drug/huiqi",
    "res/qingzhu_xin", "res/chenmu"
);
