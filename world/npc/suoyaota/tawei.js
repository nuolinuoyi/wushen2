/* 塔卫 —— 锁妖塔小怪：铁塔自己的守卫。 */
this.inherits(MONSTER);
this.set({
    name: "塔卫", gender: 1, score: 7,
    desc: "一具披着塔铸黑甲的卫士，甲面与塔墙的铸铁一模一样，连锈迹都是同一片。它的头盔下空无一物，只有两点极小的绿火在黑暗里安静地烧。它手中的铁戟横在身前，戟杆上刻着「锁」字，字缝里塞满了干涸的黑色。"
});
WORLD.XZ.monster(this, 650, "normal");
this.skill_map(["bite", 650], ["parry", 620], ["force", 620], ["staff", 650], ["lieyun_chuanxiao", 650, "staff"], ["club", 650], ["zhenyue_fumogun", 650, "club"], ["chiwu_liantijue", 620, "force"]);
this.on_damage = function (from, sh) {
    if (this.hp > 0 && this.query_status("tawei_jia") <= 0 && Math.random() < 0.35) {
        WORLD.XZ.buff(this, "tawei_jia", "塔甲", 6000, { diff_sh: 18 }, "塔卫的黑甲与塔身同源：受到伤害减免 18%");
    }
};
this.set_drop(
    { obj: "res/zhenya_suolian", min: 1, max: 1, odds: 2400 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 280 },
    { obj: "book/book#zhenyue_fumogun", min: 1, max: 1, odds: 140 },
    { obj: "st/xuanjing", min: 20, max: 40, odds: 4000 }
);
