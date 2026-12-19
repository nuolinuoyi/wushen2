/* 黑帆甲（黑帆套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "黑帆甲", desc: "以沉船帆布浸过桐油层层裱糊，再钉上铁片，沉重却极耐砍劈，透着股海腥味。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 3;
this.prop = { fy: 698, max_hp: 5584 };
this.group_name = "黑帆";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 12, mz_per: 10, hp_per: 8 } : (n >= 2 ? { gj: 300 } : null); };
