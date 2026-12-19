/* 朝阙履（朝阙套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "朝阙履", desc: "一双以旧钟架楠木刨片压成的薄底履，鞋底刻着九九八十一级细纹，每一步落下去，步点竟与阙门的钟声合得上。走在再乱的路上，脚步也能稳稳踏在同一个拍子上。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 4400, zj: 2933 };
this.group_name = "朝阙";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 42, mz_per: 22, bj_per: 16, hp_per: 12 } : (n >= 2 ? { gj: 9900 } : null); };
