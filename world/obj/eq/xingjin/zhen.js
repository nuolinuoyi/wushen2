/* 拾烬针（拾烬套·武器） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "拾烬针", desc: "一枚不过三寸长的细针，针身是拿半熔的星屑重新淬出来的，暗金色里透着一点烧过的红。针尖细得能穿过最密的灰，针尾却特意留了一小块没磨平的疙瘩，捏在指间有分量，甩出去不打飘。用久了，针身上会挂一层极薄的灰，甩之前在袖口上擦一擦，灰落了，针就亮，亮得像刚从火里夹出来的。这枚针不是用来伤人的，是用来「拾」的——它落下去的地方，往往正是别人护身最松的那一处。", eq_type: EQUIP_TYPE.WEAPON, weapon_type: WEAPON_TYPE.THROWING });
this.grade = 6;
this.prop = { gj: 36000, mz: 18000 };
this.group_name = "拾烬";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 72, bj_per: 28, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 39700 } : null); };
