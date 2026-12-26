/* 忘机掌套（忘机套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "副", name: "忘机掌套", desc: "一副薄如蝉翼的素白掌套，套面是用白芦絮抽丝织成的细布，轻得握拳时几乎没有分量，贴在掌心却隐约透着一层凉意。掌套的虎口与指根处各补着一小块灰旧的软皮，皮面磨得极薄，是一代一代人赤手练掌留下的旧垫。戴久了会发现自己的掌风会变得极轻，轻得像拂过水面的风，连树梢的叶子都不惊动，可落在人身上却沉得挪不开步。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.NONE });
this.grade = 6;
this.prop = { gj: 28100, mz: 14050 };
this.group_name = "忘机";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 64, bj_per: 24, ds_per: 18, hp_per: 16 } : (n >= 2 ? { gj: 31100 } : null); };