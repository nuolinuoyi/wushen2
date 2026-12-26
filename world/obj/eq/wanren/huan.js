/* 万仞环（万仞套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "万仞环", desc: "一枚以绝壁碎石磨成的青黑石环，环身粗糙，不圆不滑，指腹抚过去，能摸到一圈一圈细密的凿痕。环上最不显眼处嵌着一小粒铁屑，是当年凿壁的铁凿崩落的一点锋，年深日久，已与石环长在了一处。戴上它，手腕会觉得微微发沉，沉得让人出手时不由自主往下压一分——压下去的每一分，都是实在的。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 10000, bj_per: 34 };
this.group_name = "万仞";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 66, bj_per: 26, mz_per: 20, hp_per: 16 } : (n >= 2 ? { gj: 33400 } : null); };