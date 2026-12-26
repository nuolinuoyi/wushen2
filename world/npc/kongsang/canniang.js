/* 蚕娘 —— 空桑林小怪：身上落满青丝，嘴里哼着哄茧睡觉的调子。 */
this.inherits(MONSTER);
this.set({
    name: "蚕娘", gender: 2, score: 7,
    desc: "蚕眠径深处走来一个年轻女子，衣裙是青的，青得像刚从茧壳里剥出来的那层薄膜，袖口和裙摆上沾满了细丝，丝头还在轻轻飘。她怀里抱着一只扁圆的竹匾，匾里铺着七个青茧，每个茧上都用朱砂点了一个极小的点。她一路走一路哼着调子，哼到「眠」字，声音便压得极低，低到几乎听不见。见有人挡路，她也不停步，只把竹匾往你这边一倾：「它们正要入眠，你脚步太重了。」话音落下，匾沿的丝已经无声无息地滑出来，绕的人脚踝发凉。",
});
WORLD.XZ.monster(this, 6210, "normal");
this.skill_map(["force", 6210], ["whip", 6190], ["unarmed", 6190], ["kongsang_yinsi_jing", 6205, "force"], ["jiuding_xuangang_suo", 6200, "whip"], ["kongzhi_zhang", 6195, "unarmed"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_canniang_si", name: "丝缠", duration: 5000, downside: true, no_diff: true, override: 2, desc: "脚踝上缠了一圈青丝，迈不开步：闪避、普攻速度下降", prop: { ds_per: -12, gjsd_per: -10 } });
        target.send_room("<hiy>蚕娘匾沿的丝滑出来，在$N脚踝上绕了两圈；丝很轻，$N却忽然觉得抬脚费力得很，像踩着半尺深的棉絮在走。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/kongsang_si", min: 1, max: 2, odds: 2400 },
    { obj: "eq/kongsang/xue", min: 1, max: 1, odds: 120 },
    { obj: "book/book#kongzhi_zhang", min: 1, max: 1, odds: 25 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
