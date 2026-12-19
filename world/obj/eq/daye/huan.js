/* 大冶环（大冶套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "大冶环", desc: "一枚用炉心余渣凝成的铁环，环身乌黑，内壁却磨得极亮，亮处隐约映着一圈跳动的火光。戴在指上，指节会微微发烫，像是随时能攥出一把火来。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 4400, bj_per: 24 };
this.group_name = "大冶";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 48, bj_per: 18, add_bjsh_per: 10, hp_per: 14 } : (n >= 2 ? { gj: 14700 } : null); };
