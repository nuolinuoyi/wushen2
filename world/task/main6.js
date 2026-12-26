/* 主线·第六卷「问鼎卷」—— 十二步，自五千一百级问心起，乘星渡长庚、同袍守无衣、照胆过镜台、忘机入沙洲、万仞凿绝壁、问鼎登天阶，终至六千级问心。 */
this.inherits(USERTASK);
this.id = "main6";

this.FB = function (id) {
    return function (me) { return me.query_temp("fbclear_" + id, 0) ? true : false; };
};

this.STEPS = [
    { /* 1 */
        t: "叩破五千一",
        d: "合道卷走到终章，天律台的秤杆归了正，你却在台顶忽然看见西天边有一颗星，亮得不像星，像有人在很远的水上点了一盏灯。要往那颗星的方向去，先得回叩玄台，过了这道五千一百级的问心。\n（等级达到 5100，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_5100") ? true : false; },
        r: function (me) {
            me.add_exp(1300000000, 1300000000);
            me.add_obj("st/xuanjing", 400);
            me.notify("<hiy>五千一，问心已破。修为、潜能各 +1300000000，玄晶 ×400。</hiy>");
            me.notify("<wht>那颗星落到水面上的地方，停着一条乌篷渡船——「长庚渡」，以 cr changgeng 可往。</wht>");
        }
    },
    { /* 2 */
        t: "乘星长庚",
        d: "长庚渡是一片沉满星子的夜水。水底沉着星，岸边插着断缆，渡船船头刻着一颗磨平了角的星纹。长庚心的黑曜石台上凿着一口深井，井里盛着化不开的星液，长庚主·昏坐在井沿，钓竿垂进井里，不垂线也不垂钩；他只问你一句：这一路走来，有没有什么，是你舍不得放下的。\n（通关副本「长庚渡」：cr changgeng）",
        c: this.FB("changgeng"),
        r: function (me) {
            me.add_exp(3800000000, 3800000000);
            me.add_obj("st/wudaoshi", 15);
            me.notify("<hiy>长庚渡水静星沉。修为、潜能各 +3800000000，悟道石 ×15。</hiy>");
        }
    },
    { /* 3 */
        t: "叩破五千三",
        d: "五千三百级。渡船靠了岸，你回头望，那片夜水已经看不见了，只有风里还带着一点沙。你渐渐想明白长庚主那一问：舍不得不必放下，放不下的人才肯往前走。回叩玄台，把这一问问心。\n（等级达到 5300，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_5300") ? true : false; },
        r: function (me) {
            me.add_exp(1900000000, 1900000000);
            me.add_obj("st/wudaoshi", 6);
            me.notify("<hiy>五千三，问心已过。修为、潜能各 +1900000000，悟道石 ×6。</hiy>");
            me.notify("<wht>风沙深处横着一道墙缝嵌满旧甲的关城——「无衣关」，以 cr wuyiguan 可入。</wht>");
        }
    },
    { /* 4 */
        t: "同袍无衣",
        d: "无衣关的墙不是砖石垒的，是旧甲、断矛、磨平了字的木牌一层层嵌出来的。关后同袍营的火堆烧了很多年，无衣心的石台上立着一架旧衣架，架上挂着半件缺了一只袖子的旧袍。无衣主·袍披着那半件袍子站在架前，他问你：你身上这件衣，是你自己的，还是谁给你的。\n（通关副本「无衣关」：cr wuyiguan）",
        c: this.FB("wuyiguan"),
        r: function (me) {
            me.add_exp(5600000000, 5600000000);
            me.add_obj("st/wudaoshi", 16);
            me.add_obj("st/xuanjing", 720);
            me.notify("<hiy>无衣关的风沙小了一阵。修为、潜能各 +5600000000，悟道石 ×16，玄晶 ×720。</hiy>");
        }
    },
    { /* 5 */
        t: "叩破五千五",
        d: "五千五百级。出了无衣关，你肩头还像披着那半件旧袍的分量。你终于明白：衣是谁给的不要紧，要紧的是穿上了它，肯不肯替下一个冷着的人挡一挡风。回叩玄台，把这一问问心。\n（等级达到 5500，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_5500") ? true : false; },
        r: function (me) {
            me.add_exp(2700000000, 2700000000);
            me.add_obj("st/wudaoshi", 8);
            me.notify("<hiy>五千五，问心已过。修为、潜能各 +2700000000，悟道石 ×8。</hiy>");
            me.notify("<wht>风沙渐止处，平地尽头立着一面巨大的铜镜——「照胆台」，以 cr zhaodan 可入。</wht>");
        }
    },
    { /* 6 */
        t: "照胆鉴心",
        d: "照胆台是一整片灰白石板铺到天边，尽头一道高门竟是一面竖起来的铜镜，镜中照得见人，却照不见人身后的路。照影廊两侧立满镜子，走过三步回头看，影子还留在原处；洗心池水清见底；照胆心那整块天然铜镜台上，照胆主·昭膝上横着一面小手镜——他替人守了一辈子镜子，却从没在镜里见过自己。\n（通关副本「照胆台」：cr zhaodan）",
        c: this.FB("zhaodan"),
        r: function (me) {
            me.add_exp(7600000000, 7600000000);
            me.add_obj("st/wudaoshi", 17);
            me.notify("<hiy>照胆台镜面蒙了一层薄雾。修为、潜能各 +7600000000，悟道石 ×17。</hiy>");
        }
    },
    { /* 7 */
        t: "忘机鸥盟",
        d: "照胆台往北，铜气散尽，水光忽然亮了起来。白芦绕洲，群鸥歇滩，忘机心那方芦丛合拢的小水湾里，水面平得像一块沉下去的玉。忘机主·鸥坐在湾心青石上，衣裳被水汽泡得又软又旧；他忘了自己姓什么、从哪儿来，只记得当年渡这条水，是去寻一个人——而他说你的这双眼，他好像认得。\n（通关副本「忘机渚」：cr wangji）",
        c: this.FB("wangji"),
        r: function (me) {
            me.add_exp(10500000000, 10500000000);
            me.add_obj("st/wudaoshi", 18);
            me.add_obj("st/xuanjing", 880);
            me.notify("<hiy>忘机渚的水面起了细纹。修为、潜能各 +10500000000，悟道石 ×18，玄晶 ×880。</hiy>");
            me.notify("<wht>水洲尽头地气拔高，碎石渐粗——一面直上直下的绝壁没入云里——「万仞壁」，以 cr wanren 可入。</wht>");
        }
    },
    { /* 8 */
        t: "叩破五千七",
        d: "五千七百级。忘机主那一句「你的这双眼，我好像认得」，让你在水洲边站了很久。有些事想不起来，不是因为忘了，是因为还没走到该想起来的地方。回叩玄台，把这一问问心。\n（等级达到 5700，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_5700") ? true : false; },
        r: function (me) {
            me.add_exp(3700000000, 3700000000);
            me.add_obj("st/wudaoshi", 10);
            me.notify("<hiy>五千七，问心已过。修为、潜能各 +3700000000，悟道石 ×10。</hiy>");
            me.notify("<wht>绝壁脚的石滩上插着许多凿断的旧棍——「万仞壁」，以 cr wanren 可入。</wht>");
        }
    },
    { /* 9 */
        t: "万仞凿壁",
        d: "万仞壁是一整面立着的青石，壁顶没入厚云。千尺栈贴着绝壁悬空凿出，无字碑上没有一个字，碑背却凿满了一辈子数不完的横痕。万仞心那方浅窟里，万仞主·崖背贴石壁坐着，衣袍与石面长在了一处；他说当年九十七个人一起凿壁，最后只剩他一个凿到云下，抬头一看，云上头还是云。\n（通关副本「万仞壁」：cr wanren）",
        c: this.FB("wanren"),
        r: function (me) {
            me.add_exp(14500000000, 14500000000);
            me.add_obj("st/wudaoshi", 18);
            me.notify("<hiy>万仞壁的云层裂开了一线。修为、潜能各 +14500000000，悟道石 ×18。</hiy>");
            me.notify("<wht>云隙上头竟还有一座山，山腰缠着石阶，阶口立着九尊无耳大鼎——「问鼎台」，以 cr wending 可往（组队副本，单人亦可入）。</wht>");
        }
    },
    { /* 10 */
        t: "叩破五千九",
        d: "五千九百级。万仞主伸手在壁上按开一线石缝，缝里头隐隐透出一片极亮的天光。你忽然懂了：凿了一辈子没凿完，不是凿不动了，是云上头那一步，要留给下一个肯接着凿的人。回叩玄台，把这一问问心。\n（等级达到 5900，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_5900") ? true : false; },
        r: function (me) {
            me.add_exp(5100000000, 5100000000);
            me.add_obj("st/wudaoshi", 12);
            me.notify("<hiy>五千九，问心已过。修为、潜能各 +5100000000，悟道石 ×12。</hiy>");
            me.notify("<wht>云上石阶入口，九尊青铜大鼎排成一道门——「问鼎台」，以 cr wending 可入。</wht>");
        }
    },
    { /* 11 */
        t: "问鼎登台",
        d: "问鼎台筑在一整座从云里长出来的山顶上。九鼎门前九尊青铜大鼎空空如也，九鼎阶每九级蹲一尊小铜鼎，问鼎坪中央那道圆槽里铺着一圈圈细铜屑，问鼎心的圆台正中立着两丈大鼎，鼎腹里满满盛着一轮不会动的天光，鼎身铸满了分不出彼此的名字。问鼎主·钧坐在鼎足旁，手里一只小铜锤；他问你：这一路走上来，你敢不敢把自己的名字，也抛进去。\n（通关副本「问鼎台」：cr wending）",
        c: this.FB("wending"),
        r: function (me) {
            me.add_exp(19000000000, 19000000000);
            me.add_obj("st/wudaoshi", 20);
            me.add_obj("st/xuanjing", 1100);
            me.notify("<hiy>问鼎台大鼎长鸣了一声。修为、潜能各 +19000000000，悟道石 ×20，玄晶 ×1100。</hiy>");
            me.notify("<wht>问鼎主那一问，不必答给他听——回叩玄台，以 tupo 叩破最后一道六千问心，自问自答。</wht>");
        }
    },
    { /* 12 */
        t: "叩破六千",
        d: "六千级。九鼎阶走完了，大鼎里那轮天光也看过了，你才发觉鼎中那些密密麻麻的名字，从来不是刻来让人记的，是刻来让人肯把名字放下的。回叩玄台，以 tupo 答完这一问，问鼎一卷便算走到了头。\n（等级达到 6000，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_6000") ? true : false; },
        r: function (me) {
            me.add_exp(7200000000, 7200000000);
            me.add_obj("st/xuanjing", 1400);
            me.add_obj("st/wudaoshi", 24);
            me.add_title("问鼎者", "main6");
            me.notify("<hio>问鼎卷毕，问鼎之名归你。修为、潜能各 +7200000000，玄晶 ×1400，悟道石 ×24。</hio>");
            me.notify("<wht>六千级之上，九垓之外尚有太虚之境，传说那里的路还没有人凿完——往下走，路还长着。</wht>");
        }
    }
];

this.create("task/main6");

this.query_title = function (me) {
    var cur = me.query_temp("main6_step", 1);
    if (cur > this.STEPS.length) return "问鼎卷·终";
    return "问鼎卷（" + cur + "/" + this.STEPS.length + "）· " + this.STEPS[cur - 1].t;
};

this.query_desc = function (me) {
    var cur = me.query_temp("main6_step", 1);
    if (cur > this.STEPS.length) return "问鼎一卷已终。太虚之境还在更高处，等一个肯再往上走的人。";
    return this.STEPS[cur - 1].d;
};

this.query_state = function (me) {
    if (me.query_temp("main5_step", 1) < 13) return 0;
    var cur = me.query_temp("main6_step", 1);
    if (cur > this.STEPS.length) return 3;
    if (this.STEPS[cur - 1].c.call(this, me)) return 2;
    return 1;
};

this.on_finish = function (me) {
    if (me.query_temp("main5_step", 1) < 13) return false;
    var cur = me.query_temp("main6_step", 1);
    if (cur > this.STEPS.length) return false;
    var st = this.STEPS[cur - 1];
    if (!st.c.call(this, me)) return false;
    me.set_temp("main6_step", cur + 1);
    st.r.call(this, me);
    return true;
};