/* 空桑衣（空桑套·衣） */
this.inherits(EQUIPMENT);
this.set({ unit: "件", name: "空桑衣", desc: "一件青白相间的薄衫，料子是拿最细的桑丝与棉混织的，织得极疏，举起来对着光，能看见密密的针眼透出一片星点般的亮。衫子轻得不压身，袖宽，下摆长，走起路来衣角翻动，像两片贴在身侧轻轻摆动的叶子。衣襟内里缝着一道细细的暗兜，兜里搁着一粒晒干的青茧，扁扁的，捏得动了也不碎；贴身穿久了，那粒茧会被体温催出一丝极淡的暖香，闻着让人心里安静，出手也稳。", eq_type: EQUIP_TYPE.CLOTH });
this.grade = 6;
this.prop = { fy: 39700, max_hp: 317600 };
this.group_name = "空桑";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 74, bj_per: 28, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 43800 } : null); };
