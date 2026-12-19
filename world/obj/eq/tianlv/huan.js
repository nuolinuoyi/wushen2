/* 合道环（合道套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "合道环", desc: "一枚以长秤旧砣磨成的玄金环，环身沉实，内圈刻着一道极细的准星，转过来转过去，准星始终指着正前方。戴在指上，心里那些拿不定主意的事，会忽然轻重分明。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 6300, bj_per: 28 };
this.group_name = "合道";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 56, bj_per: 24, mz_per: 20, hp_per: 16 } : (n >= 2 ? { gj: 21000 } : null); };
