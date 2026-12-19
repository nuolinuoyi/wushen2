/* 主线「问天九叩」—— 十八步，自青芜镇起，至问天崖止。
   进度存于 temp.main_step（当前待完成步，1..18；19 表示已竟全功）。 */
this.inherits(USERTASK);
this.id = "main";

this.FB = function (id) {
    return function (me) { return me.query_temp("fbclear_" + id, 0) ? true : false; };
};
this.learned_cnt = function (me) {
    var n = 0;
    for (var id in me.skills) {
        var b = SKILL.get(id);
        if (b && b.grade >= 1) n++;
    }
    return n;
};
this.has_family = function (me) {
    return me.family && me.family !== FAMILIES.NONE && me.family !== FAMILIES.MONSTER;
};

var EXP = 0;
this.STEPS = [
    { /* 1 */
        t: "叩开玄门",
        d: "青芜镇不大，你刚站稳脚跟，镇口那位里正便朝东边抬了抬下巴——镇东有座叩玄台，石纹照得出人心里那点火。先去见过守在台边的老周，听听他怎么说。\n（去青芜镇东边的叩玄台，见一见老周）",
        c: function (me) { return me.query_temp("main_1") ? true : false; },
        r: function (me) {
            me.add_exp(200, 3000);
            me.notify("<wht>老周把扫帚往石台边一靠：「修行先立骨。你既是空着手来的，老朽先借你几口丹田气——站到台边来，想学什么，开口便是（xue 武学id from 老周）。」</wht>");
            me.notify("<hiy>修为 +200，潜能 +3000。</hiy>");
        }
    },
    { /* 2 */
        t: "初试身手",
        d: "老周说，再好的道理，不如亲手使出一招。法子有二：一是拜入师门请师父传授，二是去各处搜寻手抄的秘籍研读。先学会任意一门武学，把架子立起来。\n（学会任意 1 本武学）",
        c: function (me) { return this.learned_cnt(me) >= 1; },
        r: function (me) {
            me.add_exp(2000, 2000);
            me.add_obj("book/book#kaiyuan_zhang");
            me.notify("<hiy>你已摸到修行门径。修为、潜能各 +2000，并得《初阳掌》秘籍一册。</hiy>");
        }
    },
    { /* 3 */
        t: "雾吞竹林",
        d: "青芜镇南的竹林在十年前一夜起雾，雾会吃人。镇里先后进去了七八个后生，没有一个回来。这桩事，得有人去看个明白。\n（通关副本「雾吞竹林」：jh 面板或 cr zhulin）",
        c: this.FB("zhulin"),
        r: function (me) {
            me.add_exp(120000, 120000);
            me.add_obj("res/qingzhu_xin", 3);
            me.notify("<hiy>竹林雾散。修为、潜能各 +120000，青竹心 ×3。</hiy>");
        }
    },
    { /* 4 */
        t: "拜入山门",
        d: "散修无根，如水上浮萍。东陆如今有五处可去：观云渡北望的太微观、玄丘书院、赤梧山、幽泉渊——挑一处合你脾气的，拜入山门。\n（前往任一势力，拜师入门：bai <掌门>）",
        c: this.has_family,
        r: function (me) {
            me.add_obj("st/wudaoshi", 1);
            me.notify("<hiy>自此你便不是无根之人了。悟道石 +1。</hiy>");
        }
    },
    { /* 5 */
        t: "湫水沉舟",
        d: "湫水渡口往南，水底横着一条沉了多年的客船，每逢月黑便有人在船上看见灯火。船夫说，船里头的东西，在等一个能帮它把船撑回去的人。\n（通关副本「湫水沉舟」：cr chenzhou）",
        c: this.FB("chenzhou"),
        r: function (me) {
            me.add_exp(550000, 550000);
            me.add_obj("book/book#lieyun_chuanxiao");
            me.notify("<hiy>沉舟渡魂。修为、潜能各 +550000，并得《裂云穿霄枪》秘籍一册。</hiy>");
        }
    },
    { /* 6 */
        t: "叩玄一重",
        d: "修为满了，心却还没跟上——这叫「瓶颈」。走到一百级时，心魔自会来叩你的门。到青芜镇叩玄台，以 tupo 开启问心试炼，连过三重，方能破境。\n（等级达到 100，并在叩玄台完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_100") ? true : false; },
        r: function (me) {
            me.add_obj("st/xuanjing", 50);
            me.notify("<hiy>一举破境。玄晶 +50。</hiy>");
        }
    },
    { /* 7 */
        t: "荒祠狐火",
        d: "观云渡外十里有一处荒废的狐祠，夜里有青白色火光自窗棂里飘出来，照见墙上一尾九条尾巴的影子。祠里供的不是神，是一位不肯走的老住户。\n（通关副本「荒祠狐火」：cr huci）",
        c: this.FB("huci"),
        r: function (me) {
            me.add_exp(1600000, 1600000);
            me.notify("<hiy>狐火已熄。修为、潜能各 +1600000。</hiy>");
        }
    },
    { /* 8 */
        t: "试炼洞中见真章",
        d: "赤梧山后有一处试炼洞，山门弟子入内试锋芒，出来时衣袍总是焦的。洞中石髓熔岩，有东西守着，不认人，只认手上的真功夫。\n（通关副本「赤梧试炼洞」：cr shiliandong）",
        c: this.FB("shiliandong"),
        r: function (me) {
            me.add_exp(3200000, 3200000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>试炼洞过关。修为、潜能各 +3200000，悟道石 ×2。</hiy>");
        }
    },
    { /* 9 */
        t: "三叩问心",
        d: "三百级，是一道不高不矮的门槛。道行的好处开始显出来了，人心的杂念也开始多起来了。回叩玄台再问一次心。\n（等级达到 300，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_300") ? true : false; },
        r: function (me) {
            me.add_exp(1200000, 1200000);
            me.add_temp("gongji", 2000);
            me.add_temp("sm_level", 1);
            me.add_obj("book/book#taiwei_zuowang_jing");
            me.notify("<hiy>三叩问心，道心渐明。修为、潜能各 +1200000，宗门贡献与声望随之而来，并得《太微坐忘经》秘籍一册。</hiy>");
        }
    },
    { /* 10 */
        t: "黑帆落帆",
        d: "观云渡往北的水面上，近来常有一面黑帆在雾里横过，不靠岸，也不走。老船工认得那帆——三年前被水匪吞掉的那条船，连人带船又回来了。\n（通关副本「黑帆水寨」：cr heifan）",
        c: this.FB("heifan"),
        r: function (me) {
            me.add_exp(5500000, 5500000);
            me.notify("<hiy>黑帆落定。修为、潜能各 +5500000。</hiy>");
        }
    },
    { /* 11 */
        t: "剑冢听剑",
        d: "玄都旧城外，有一处被人称「玉京剑冢」的山谷。谷里插满了断剑，风过时有细碎的剑鸣声，有人说那是剑在听人，也有人说那是剑在挑人。\n（通关副本「玉京剑冢」：cr jianzhong）",
        c: this.FB("jianzhong"),
        r: function (me) {
            me.add_exp(8000000, 8000000);
            me.add_obj("st/xuanjing", 100);
            me.notify("<hiy>剑冢听剑。修为、潜能各 +8000000，玄晶 ×100。</hiy>");
        }
    },
    { /* 12 */
        t: "五叩问心",
        d: "五百级了。你手里的招式已经成了形，可形越稳，心魔越会学着你的形。回叩玄台，再问一次。\n（等级达到 500，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_500") ? true : false; },
        r: function (me) {
            me.add_exp(3000000, 3000000);
            me.add_temp("gongji", 1500);
            me.notify("<hiy>五叩问心。修为、潜能各 +3000000，宗门对你已将另眼相看。</hiy>");
        }
    },
    { /* 13 */
        t: "涤墨",
        d: "玄丘书院的藏书阁夜里传出面页翻动的声音，第二日阁中书册便少了一页。山长说，阁里养的墨魇成了气候，把半座藏书阁拖进了墨海。\n（通关副本「玄丘墨魇」：cr moyan）",
        c: this.FB("moyan"),
        r: function (me) {
            me.add_exp(10000000, 10000000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>墨海涤清。修为、潜能各 +10000000，悟道石 ×2。</hiy>");
        }
    },
    { /* 14 */
       t: "血莲池",
        d: "幽泉渊底有一方池，池里开着一株血红的莲。幽泉教把它当作圣物，渊外的人却只看见年年不见少的白骨。莲花越好，池底的东西越饿。\n（通关副本「幽泉血莲池」：cr xuelian）",
        c: this.FB("xuelian"),
        r: function (me) {
            me.add_exp(13000000, 13000000);
            me.notify("<hiy>血莲已斩。修为、潜能各 +13000000。</hiy>");
        }
    },
    { /* 15 */
        t: "七叩问心",
        d: "七百级，道心将成未成，最是难熬。七叩问心，不为破境，只为看清自己手里这条路，是不是还想走下去。\n（等级达到 700，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_700") ? true : false; },
        r: function (me) {
            me.add_exp(5000000, 5000000);
            me.add_temp("gongji", 1500);
            me.add_temp("sm_level", 1);
            me.add_obj("book/book#shuangtian_jimie_jian");
            me.notify("<hiy>七叩问心。修为、潜能各 +5000000，宗门已视你为柱石，并得《霜天寂灭剑》秘籍一册。</hiy>");
        }
    },
    { /* 16 */
        t: "镇霜",
        d: "东陆北面有一条终年积雪的古道，传说当年玄都的最后一支守军就是冻死在那条道上。雪下有甲胄摩擦声，有马嘶，还有一柄不肯倒下的长刀。\n（通关副本「霜骸古道」：cr shuanghaigu）",
        c: this.FB("shuanghaigu"),
        r: function (me) {
            me.add_exp(15000000, 15000000);
            me.add_obj("st/wudaoshi", 2);
            me.notify("<hiy>霜骸归寂。修为、潜能各 +15000000，悟道石 ×2。</hiy>");
        }
    },
    { /* 17 */
        t: "九叩问心",
        d: "九百级，只差最后一步。最后一道心魔不问你的过去，只问你往后想走到哪里。答不出，也不算丢脸——再去走一段路，回头再答。\n（等级达到 900，并完成问心试炼：tupo）",
        c: function (me) { return me.query_temp("tupo_ok_900") ? true : false; },
        r: function (me) {
            me.add_exp(8000000, 8000000);
            me.add_temp("gongji", 1000);
            me.notify("<hiy>九叩问心。修为、潜能各 +8000000。你的名字，已在东陆传开了。</hiy>");
        }
    },
    { /* 18 */
        t: "玄都问天",
        d: "玄都陷落的那一夜，满城灯火从中轴长街一直亮到南门祭台，然后一起熄灭。如今外城里还留着那夜的影子，南门祭台上跪着的那位「墟将」，守的到底是什么？\n（通关副本「玄都外城」与「问天崖·心魔劫」：cr xuandu / cr xinmo）",
        c: function (me) { return (this.FB("xuandu")(me) && this.FB("xinmo")(me)); },
        r: function (me) {
            me.add_exp(20000000, 20000000);
            me.add_obj("book/book#jiuyou_shitian");
            me.add_obj("eq/xinmo/jian"); me.add_obj("eq/xinmo/yi"); me.add_obj("eq/xinmo/xue"); me.add_obj("eq/xinmo/huan");
            me.add_title("问天者", "main");
            me.notify("<hio>玄都问天，尘埃落定。你得了「问天者」之名，并获《九幽噬天》秘籍与一套「道心」装束。</hio>");
        }
    }
];

this.create("task/main");

this.query_title = function (me) {
    var cur = me.query_temp("main_step", 1);
    if (cur > this.STEPS.length) return "问天九叩·终";
    return "问天九叩（" + cur + "/" + this.STEPS.length + "）· " + this.STEPS[cur - 1].t;
};

this.query_desc = function (me) {
    var cur = me.query_temp("main_step", 1);
    if (cur > this.STEPS.length) return "十九步问天已竟。东陆的路还长，往后的章节，留给后来者书写。";
    return this.STEPS[cur - 1].d;
};

this.query_state = function (me) {
    var cur = me.query_temp("main_step", 1);
    if (cur > this.STEPS.length) return 3;
    /* 第 1 步在尚未到过叩玄台之前不显示（由里正引路） */
    if (cur === 1 && !me.query_temp("main_1") && me.level < 1) return 0;
    if (this.STEPS[cur - 1].c.call(this, me)) return 2;
    return 1;
};

this.on_finish = function (me) {
    var cur = me.query_temp("main_step", 1);
    if (cur > this.STEPS.length) return false;
    var st = this.STEPS[cur - 1];
    if (!st.c.call(this, me)) return false;
    me.set_temp("main_step", cur + 1);
    st.r.call(this, me);
    return true;
};