/* 吹灰客 —— 星烬原小怪：背着一只长颈吹管，走过的地方，灰都要被吹开来看一眼。 */
this.inherits(MONSTER);
this.set({
    name: "吹灰客", gender: 1, score: 7,
    desc: "一个瘦长的中年人，背着一根一人高的铜吹管，管身被手汗浸成暗褐色，管口蒙着一层薄薄的灰。他走一步，便弯下腰，用吹管对着地面吹一口长气，吹开灰再蹲下去看，看完了才起身再走。别人问他找什么，他不答，只吹。他说这原上的灰底下压着很多东西，吹开了才知道哪一样还没烧透。见你挡住去路，他把吹管从背上抽下来，管口对准你胸口，先吹了一口：「借过。」那一口气出来时又急又冷，吹得人胸前衣襟纸一样贴下去。",
});
WORLD.XZ.monster(this, 6070, "normal");
this.skill_map(["force", 6070], ["staff", 6050], ["dodge", 6040], ["baoyi_wending_jing", 6065, "force"], ["wanren_chuanyun_qiang", 6060, "staff"], ["huijin_bu", 6055, "dodge"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.2) {
        target.add_status({ id: "xz_chuihui_liang", name: "吹凉", duration: 5000, downside: true, no_diff: true, override: 2, desc: "一口气吹凉了胸口的热劲：防御、普攻速度下降", prop: { fy_per: -12, gjsd_per: -9 } });
        target.send_room("<hiz>吹灰客鼓腮一吹，长管里涌出一股冷风，$N胸前一凉，护身那股热劲像被人吹散的炉灰，薄了一半。</hiz>", this);
    }
};
this.set_drop(
    { obj: "res/xingjin_sha", min: 1, max: 2, odds: 2400 },
    { obj: "eq/xingjin/xue", min: 1, max: 1, odds: 120 },
    { obj: "book/book#shijin_jue", min: 1, max: 1, odds: 25 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 300 }
);
