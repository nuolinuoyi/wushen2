/* 鉴心客 —— 照胆台小怪：照影廊里替人看镜的鉴心客；他替无数人看过镜子，唯独自己那一面，至今没敢照。 */
this.inherits(MONSTER);
this.set({
    name: "鉴心客", gender: 1, score: 8,
    desc: "廊子中段摆着一张矮几，几后坐着个青衫人，几上铺着一面巴掌大的小铜镜，镜旁放着一册翻得起了毛的册子，册上密密记着人名与判语，字迹一丝不苟。他见人过廊，便抬起眼来，目光不打量你的脸，只在你胸口停一停，像是在看什么看不见的东西：「照过镜了？照出几分成色？」你若答了，他便在小册上添一笔；你若答得含糊，他也不催，只把小镜推到你面前，指尖在镜背轻轻一敲：「自己看。看完告诉我，你这一路，哪一步走得不后悔。」话说得客气，可你若不照，他却先起了身，袖子里的手已按上了剑柄。",
});
WORLD.XZ.monster(this, 5430, "normal");
this.skill_map(["force", 5430], ["parry", 5395], ["sword", 5395], ["taiqing_ningxi_jing", 5425, "force"], ["zhaodan_jianxin_jing", 5425, "parry"], ["caiyun_tingyu_jian", 5420, "sword"]);
this.on_attack_over = function (target, par, sh) {
    if (target && target.hp > 0 && sh > 0 && Math.random() < 0.22) {
        target.add_status({ id: "xz_jianxin_ping", name: "判语", duration: 4000, downside: true, no_diff: true, override: 2, desc: "被他一句判语说中心事，气血一滞：防御下降", prop: { fy_per: -12 } });
        target.send_room("<hiy>鉴心客剑压在$N肩头，像在册子上落下一笔判语：「这一下，你躲得不干净。」那一言落下来，$N胸口竟真的沉了沉。</hiy>", this);
    }
};
this.set_drop(
    { obj: "res/zhaodan_guang", min: 1, max: 2, odds: 2400 },
    { obj: "eq/zhaodan/suo", min: 1, max: 1, odds: 150 },
    { obj: "book/book#zhaodan_jianxin_jing", min: 1, max: 1, odds: 45 },
    { obj: "cash/saodang", min: 1, max: 1, odds: 260 }
);