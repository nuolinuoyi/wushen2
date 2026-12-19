/* 汗青衣（汗青套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "汗青衣", desc: "一件被墨色浸透的长衣，衣料本应是青的，此刻青里透黑，像是被泡过又晾干了好几回。衣襟与袖口缀着几片极薄的旧竹片，走动时相击，发出轻轻的「嗒、嗒」声，像没有人翻的简，自己却在翻。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 14500, max_hp: 116000 };
this.group_name = "汗青";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 50, bj_per: 18, add_bjsh_per: 10, hp_per: 14 } : (n >= 2 ? { gj: 16000 } : null); };
