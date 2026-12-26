/* 问鼎环（问鼎套·饰） */
this.inherits(EQUIPMENT);
this.set({ unit: "枚", name: "问鼎环", desc: "一枚以铸鼎余铜浇成的小环，环身暗铜色，沉得坠指，内圈却光润如镜，映得出指节的纹路。环面铸着一圈极细的横纹，纹路细密得几乎看不见，凑近数，数到九十九便再也数不下去，像铸它的人有意留着最后一道，要戴它的人自己去补。戴上之后，手腕微沉，抬手之间总像多带了一点分量——那一点分量，恰好够让人在出手前一瞬，多想一想。", eq_type: EQUIP_TYPE.RING });
this.grade = 6;
this.prop = { gj: 10750, bj_per: 35 };
this.group_name = "问鼎";
this.group_prop = function (n) { return n >= 4 ? { gj_per: 70, bj_per: 26, mz_per: 22, hp_per: 18 } : (n >= 2 ? { gj: 36000 } : null); };