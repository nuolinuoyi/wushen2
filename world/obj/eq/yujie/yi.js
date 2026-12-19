/* 阙影衣（玉阙套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "阙影衣", desc: "旧朝内侍的深青直裰，袖口磨得发白，衣襟里缝着几道细细的银线。穿上它走在长街上，连自己的脚步声都会不自觉地放轻。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 5;
this.prop = { fy: 800, max_hp: 6400 };
this.group_name = "玉阙";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 19, mz_per: 14, bj_per: 8, fy_per: 10 } : (n >= 2 ? { gj: 1600 } : null); };
