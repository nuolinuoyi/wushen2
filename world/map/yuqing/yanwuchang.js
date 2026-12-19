this.inherits(ROOM);
this.set({
    name: "玉京演武场",
    desc: "一块天然的白玉坪台，四角各压着一方镇石，石上刻着流霜、青冥、太微三脉的剑诀总纲。坪上无尘，据说哪怕一片落叶跌下来，还没落地就会被谁的剑气削成两半。苏挽星常独自在坪上练剑，剑光起时，满坪的云都被照得发亮。往北是太微殿，往东是剑冢入口，往西那座断崖便是问天崖。",
    exits: { south: "yuqing/shanmen", north: "yuqing/taiweidian", east: "yuqing/jianzhongkou", west: "yuqing/wentianya" }
});
this.no_fight = true;
this.set_npc("npc/yuqing/suwanxing");
