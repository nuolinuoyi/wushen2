/* 汗青环（汗青套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "汗青环", desc: "一枚以旧笔管削成的细环，环身细如小指，笔管上那点剥落的漆还在，勉强看得出一个「书」字的最后一笔。戴在指上，心里那些想说的话，会一句一句先在心里排好了队，才肯出来。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 4800, bj_per: 25 };
this.group_name = "汗青";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 50, bj_per: 18, add_bjsh_per: 10, hp_per: 14 } : (n >= 2 ? { gj: 16000 } : null); };
