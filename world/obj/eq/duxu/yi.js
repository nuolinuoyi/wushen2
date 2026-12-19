/* 渡虚道衣（渡虚套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "渡虚道衣", desc: "一件月白色的宽大道衣，衣上的褶子永远抚不平，也永远不多一道。穿上它，呼吸会比平时慢半拍，像身子自己晓得：再往上走，急是没用的。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 3000, max_hp: 24000 };
this.group_name = "渡虚";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 34, bj_per: 18, mz_per: 20, hp_per: 14 } : (n >= 2 ? { gj: 6800 } : null); };
