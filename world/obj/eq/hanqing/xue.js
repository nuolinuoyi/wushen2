/* 汗青履（汗青套·履） */
this.inherits(EQUIPMENT);
this.set({ unit: "双", name: "汗青履", desc: "一双以竹篾编底、外裹薄皮的软履，履底被墨浸得又黑又韧，踏在石上不滑不响。走久了，履底会隐隐透出一丝竹青，像脚下的路，每一步都踩在没写完的简上。", eq_type: EQUIP_TYPE.SHOES });
this.grade = 6;
this.prop = { ds: 7250, zj: 4800 };
this.group_name = "汗青";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 50, bj_per: 18, add_bjsh_per: 10, hp_per: 14 } : (n >= 2 ? { gj: 16000 } : null); };
