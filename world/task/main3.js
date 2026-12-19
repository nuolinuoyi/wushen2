/* 主线·第三卷「渡虚卷」—— 十二步，自两千一百级问心起，出玄都、渡天门、过云梦、雷池、悬圃、紫微，终至渡虚台三千级问心。 */
this.inherits(USERTASK);
this.id = "main3";

this.FB = function (id) {
    return function (me) { return me.query_temp("fbclear_" + id, 0) ? true : false; };
};

this.STEPS = [
    { /* 1 */
        t: "叩破两千一",
        d: "凝真卷走到头，你站在玄都最高的残塔上往北望，看见云层裂开了一道缝，缝里有水光。那里有一条河，河上无桥无舟，只有一个只会问「你要去哪里」的摆渡人。但要往北走，先得回叩玄台过了这道两千一百级的问心。\n（等级达到 2100，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_2100") ? true : false; },
        r: function (me) {
            me.add_exp(300000000, 300000000);
            me.add_obj("st/xuanjing", 250);
            me.notify("<hiy>千一之后的头一道问心已破。修为、潜能各 +300000000，玄晶 ×250。</hiy>");
            me.notify("<wht>云缝里的水声听得更清了。玄都以北的「天门渡」已经开了口子——以 cr tianmen 可往。</wht>");
        }
    },
    { /* 2 */
        t: "天门渡",
        d: "渡虚关外横着一条望不见对岸的大河，河心有一方托在水上的白地。摆渡人不撑篙、不摇橹，只问来客一句「你要去哪里」。这一问，问的不是地名，是你这一路走来的缘由。\n（通关副本「天门渡」：cr tianmen）",
        c: this.FB("tianmen"),
        r: function (me) {
            me.add_exp(900000000, 900000000);
            me.add_obj("st/wudaoshi", 5);
            me.notify("<hiy>渡河已毕。修为、潜能各 +900000000，悟道石 ×5。</hiy>");
        }
    },
    { /* 3 */
        t: "叩破两千三",
        d: "两千三百级。过了河，你回头望了一眼，来路已经被水汽盖住了。心里那句「你要去哪里」还没有答完——原来这一问问的不是去处，是肯不肯一直走下去。回叩玄台，把这句答完。\n（等级达到 2300，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_2300") ? true : false; },
        r: function (me) {
            me.add_exp(450000000, 450000000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>千三问心已过。修为、潜能各 +450000000，悟道石 ×2。</hiy>");
            me.notify("<wht>渡口北面起了大雾，雾里有城郭灯火，也有水声。那是「云梦泽」——以 cr yunmeng 可入。</wht>");
        }
    },
    { /* 4 */
        t: "云梦泽",
        d: "云梦泽九百里，雾里常现城郭楼台。那城是蜃楼主阿蜃吐了九百年的一口气，好看得让人不愿走；走进去的人，最后都成了泽边的迷津客。你得走到水镜尽头，告诉她：这座城，你不住。\n（通关副本「云梦泽」：cr yunmeng）",
        c: this.FB("yunmeng"),
        r: function (me) {
            me.add_exp(1350000000, 1350000000);
            me.add_obj("st/wudaoshi", 6);
            me.add_obj("st/xuanjing", 300);
            me.notify("<hiy>蜃城已散。修为、潜能各 +1350000000，悟道石 ×6，玄晶 ×300。</hiy>");
        }
    },
    { /* 5 */
        t: "叩破两千五",
        d: "两千五百级。雾散之后，你看东西比从前清楚了许多：那些看着最好的、最舍不得走的，多半是假的。可也正因如此，肯往前走的人才显得难得。回叩玄台问心。\n（等级达到 2500，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_2500") ? true : false; },
        r: function (me) {
            me.add_exp(600000000, 600000000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>千五问心已过。修为、潜能各 +600000000，悟道石 ×2。</hiy>");
            me.notify("<wht>雾散处现出一片黑水，水上终年横着一层紫云——「古雷池」，以 cr leichi 可往。</wht>");
        }
    },
    { /* 6 */
        t: "古雷池",
        d: "古时候修行者渡劫选在雷池，因为这里的雷最直，不绕弯子。池心坐着司雷使，他自己是鼓，自己也是槌。你要借他的雷淬一淬自己这一路走来的道心，就得先让他瞧得起你。\n（通关副本「古雷池」：cr leichi）",
        c: this.FB("leichi"),
        r: function (me) {
            me.add_exp(1900000000, 1900000000);
            me.add_obj("st/wudaoshi", 7);
            me.notify("<hiy>雷劫已过，你只觉骨缝里都透着一股清亮。修为、潜能各 +1900000000，悟道石 ×7。</hiy>");
        }
    },
    { /* 7 */
        t: "叩破两千七",
        d: "两千七百级。挨过那一道雷，你才明白：劫不是来毁人的，是来问人的——问你还敢不敢往前走。回叩玄台，把这一问问心。\n（等级达到 2700，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_2700") ? true : false; },
        r: function (me) {
            me.add_exp(800000000, 800000000);
            me.add_obj("st/xuanjing", 400);
            me.notify("<hiy>千七问心已过。修为、潜能各 +800000000，玄晶 ×400。</hiy>");
            me.notify("<wht>雷池以北，云海之下浮着一方青石台，台上有药香——「悬圃残苑」，以 cr xuanpu 可入。</wht>");
        }
    },
    { /* 8 */
        t: "悬圃残苑",
        d: "悬圃是古修栽灵药的地方，如今药畦里长的早已分不清是草是精，就连那位守圃的老园丁也把自己种进了土里，扎了根、缠了藤，日日夜夜守着一畦早已无人来采的药。你去了，他问你：你是来采药的，还是来替他松土的？\n（通关副本「悬圃残苑」：cr xuanpu）",
        c: this.FB("xuanpu"),
        r: function (me) {
            me.add_exp(2550000000, 2550000000);
            me.add_obj("st/wudaoshi", 8);
            me.notify("<hiy>圃心已静，老园丁的根终于松了。修为、潜能各 +2550000000，悟道石 ×8。</hiy>");
        }
    },
    { /* 9 */
        t: "叩破两千九",
        d: "两千九百级。从悬圃出来，你身上也带了一缕药香——不是治伤的药，是治心的：守一样东西守到把自己也种进去，未必是痴，也可能是这一路上最难得的一份笃定。回叩玄台问心。\n（等级达到 2900，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_2900") ? true : false; },
        r: function (me) {
            me.add_exp(1200000000, 1200000000);
            me.add_obj("st/wudaoshi", 3);
            me.notify("<hiy>千九问心已过。修为、潜能各 +1200000000，悟道石 ×3。</hiy>");
            me.notify("<wht>悬圃以北是一片按星图排的城垣废墟，夜里城影倒悬于天——「紫微墟」，以 cr ziwei 可入。</wht>");
        }
    },
    { /* 10 */
        t: "紫微墟",
        d: "紫微墟是一座城，也是一幅画在地上的星图。城垣按周天方位排了街巷，星还在，城空了。垣主天枢守了一辈子，只想知道：星错了，还是城错了。你去替他看一眼，再替他把这座倒悬的城扶正。\n（通关副本「紫微墟」：cr ziwei）",
        c: this.FB("ziwei"),
        r: function (me) {
            me.add_exp(3400000000, 3400000000);
            me.add_obj("st/xuanjing", 500);
            me.add_obj("st/wudaoshi", 8);
            me.notify("<hiy>星垣复正。修为、潜能各 +3400000000，玄晶 ×500，悟道石 ×8。</hiy>");
        }
    },
    { /* 11 */
        t: "渡虚台",
        d: "云海之上悬着一座极薄的墨玉台，台上立着一面无字的石壁，壁上全是深浅不一的掌印。台心坐着一个白衣人，自称渡虚者太始，已经等了很久，只等一个能把这条路走到头的人，替他把这方台子接过去。\n（通关副本「渡虚台」：cr duxu）",
        c: this.FB("duxu"),
        r: function (me) {
            me.add_exp(4600000000, 4600000000);
            me.add_obj("st/wudaoshi", 10);
            me.notify("<hiy>渡虚台已登。修为、潜能各 +4600000000，悟道石 ×10。</hiy>");
            me.notify("<wht>太始让开了半个位子。可这一步终究得你自己迈——回叩玄台，以 tupo 叩破最后一道三千问心。</wht>");
        }
    },
    { /* 12 */
        t: "叩破三千",
        d: "三千级。你从渡虚台上走下来，身后石壁上多了一道很浅的新掌印。最后一道问心不在台上，在你自己心里：肯不肯把这条路一直走下去，走到连「问」这个字都不必再问。回叩玄台，以 tupo 答完这一问，渡虚一卷便算走到了头。\n（等级达到 3000，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_3000") ? true : false; },
        r: function (me) {
            me.add_exp(2000000000, 2000000000);
            me.add_obj("st/xuanjing", 800);
            me.add_obj("st/wudaoshi", 10);
            me.add_title("渡虚者", "main3");
            me.notify("<hio>渡虚卷毕，渡虚之名归你。修为、潜能各 +2000000000，玄晶 ×800，悟道石 ×10。</hio>");
            me.notify("<wht>三千级之上的路，已不在这一卷书里。渡虚台石壁上的掌印还在等着下一道——传说那位太始留在台上的两卷红品真典，只肯给能接下这一印的人。</wht>");
        }
    }
];

this.create("task/main3");

this.query_title = function (me) {
    var cur = me.query_temp("main3_step", 1);
    if (cur > this.STEPS.length) return "渡虚卷·终";
    return "渡虚卷（" + cur + "/" + this.STEPS.length + "）· " + this.STEPS[cur - 1].t;
};

this.query_desc = function (me) {
    var cur = me.query_temp("main3_step", 1);
    if (cur > this.STEPS.length) return "渡虚一卷已终。云海之上的路，留给后面的卷册去写。";
    return this.STEPS[cur - 1].d;
};

this.query_state = function (me) {
    if (me.query_temp("main2_step", 1) < 14) return 0;
    var cur = me.query_temp("main3_step", 1);
    if (cur > this.STEPS.length) return 3;
    if (this.STEPS[cur - 1].c.call(this, me)) return 2;
    return 1;
};

this.on_finish = function (me) {
    if (me.query_temp("main2_step", 1) < 14) return false;
    var cur = me.query_temp("main3_step", 1);
    if (cur > this.STEPS.length) return false;
    var st = this.STEPS[cur - 1];
    if (!st.c.call(this, me)) return false;
    me.set_temp("main3_step", cur + 1);
    st.r.call(this, me);
    return true;
};
