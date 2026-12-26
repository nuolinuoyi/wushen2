/* 每日悬赏「除墟令」—— 每日 3 张，随机指向一处已解锁副本；讨平即归，回禀领赏。 */
this.inherits(USERTASK);
this.id = "daily";

this.create("task/daily");

this.POOL = ["zhulin", "chenzhou", "huci", "shiliandong", "heifan", "jianzhong", "moyan", "xuelian", "shuanghaigu", "xuandu", "xinmo", "yujie", "xiyuan", "bishui", "guanxing", "huozhong", "wentianlu", "tianmen", "yunmeng", "leichi", "xuanpu", "ziwei", "duxu", "xuhai", "kunwu", "fusang", "juntian", "ruoshui", "guixu", "tianyuan", "daye", "hanqing", "changye", "wangyan", "tianlv", "changgeng", "wuyiguan", "zhaodan", "wangji", "wanren", "xingjin", "kongsang", "bailu", "guihe", "wuhe"];

this.flavor = {
    zhulin: "雾又浓了三分，镇南竹林里的东西该收了。",
    chenzhou: "湫水渡口的客船每夜都亮灯，船上等着人把它的名字念完。",
    huci: "狐火照野，荒祠里那位老住户的耐心快用尽了。",
    shiliandong: "赤梧山试炼洞的熔岩又涨了一线，洞里那位石头做的东西在找能站到最后的人。",
    heifan: "黑帆又在水面上晃了一夜，渡口的老船工连酒都没敢多喝。",
    jianzhong: "玉京剑冢风大，断剑响了一宿，像是在催什么人来。",
    moyan: "玄丘藏书阁的墨味又漏出来了，山长的脸色一日比一日沉。",
    xuelian: "幽泉渊底的血雾漫到了栈道上，再不收，渊口也藏不住。",
    shuanghaigu: "霜骸古道的风雪停了一日，雪下的马蹄声反而更近了。",
    xuandu: "玄都外城夜深时灯火自亮，南门祭台上的那位，又朝长街回了一次头。",
    xinmo: "问天崖的劫云压得很低，崖上有人正等着看你心里那点东西。",
    yujie: "内城玉阶的灯又亮起来了，石阶上的俑影比昨夜多站了一排。",
    xiyuan: "西苑的草木长疯了，药香混着腥气一路飘到下风口，再没人管要出大事。",
    bishui: "湖底的钟自己响了三声，岸边渔户的船底都结了一层薄冰。",
    guanxing: "观星台的星图缺了一角，夜夜有星子从天上往下掉。",
    huozhong: "旧京的余火还没灭，隔着十里都能看见城头上走动的影子。",
    wentianlu: "通天古道的石阶又多了几级，有人在最高处站着，等你走上去。",
    tianmen: "渡口的石碑又渗了一层水汽，河心的摆渡人在雾里问了一早上的「你要去哪里」。",
    yunmeng: "云梦泽的雾漫过堤了，雾里那座城灯火通明，连镇上的孩子都说闻到了城里飘来的饭香。",
    leichi: "雷池上空那层紫云压得低极了，云里滚了一夜的闷雷，池水已经漫过铁堤三寸。",
    xuanpu: "悬圃的藤蔓垂到崖下了，满山的药香浓得呛人，听说苑子里有个佝偻的影子在夜里锄地。",
    ziwei: "紫微墟的七门又熄了一盏，夜里有星无云，满城的空巷都在呜呜地念着星名，念得人心里发空。",
    duxu: "云海之上那方石台今夜格外亮，影子桥垂到了崖边——有人坐在台心，已经等了很久很久。",
    xuhai: "云海尽处咸潮拍天，漂出去钓「渡」的浮槎又空着回来了三只，海上有位槎主正等着人上船。",
    kunwu: "铜炉山的火三天没熄，山腰的铜铃一齐响，听说炉心那位铸山主刚刚开了一炉，正缺一块好料。",
    fusang: "东海尽头有树生光，枝头的金乌整夜不宿，扶桑主在树下晒发，说晒干了就要去赶日头。",
    juntian: "钧天阙的钟声一夜响到亮，九道石阶上的兵器声越来越近，阙主无音静坐殿中，说在听一曲没人听得见的歌。",
    ruoshui: "弱水津的石碑又渗了一层水汽，渡口漂着的沫子底下，弱水君照了一夜的镜子，问过往的人还认不认得自己的影子。",
    guixu: "万水归墟之处灯火一夜暗了三成，倒悬川的沉船排着队往上漂，归墟主寂提着一盏将熄的灯，在等最后一个把名字交出来的人。",
    tianyuan: "天元局的星子一夜之间落了三回，星坪上那个捡棋子的老童说，枰心那一位等得有些不耐烦了。",
    daye: "大冶的风箱响了一整夜，炉膛的热气顺着地底冒到山外，听说炉心那一位又起了一炉锤——敲的是骨头。",
    hanqing: "汗青的墨池又涨了一寸，断简林里那位抄书的老妪把整座简山翻了一遍，说是有半句总要人替她补全。",
    changye: "长夜街上的灯又灭了两盏，更鼓数到第十九下还没停，无晓街头那位旅人问了一宿的天亮。",
    wangyan: "忘言门内一片死寂，止水台沿的旧经文被风翻了一页，只翻了一页，便再没人肯出声。",
    tianlv: "天律台的四十九级石阶今晨又亮了，悬律廊的素绢垂得极低，合道心那杆长秤一夜没偏过——秤主在等一个答得上话的人。",
    changgeng: "长庚渡的水面浮着碎星，星渡口的木牌又添了一道新痕，沉星滩那块陨石的光昨夜亮了半宿——撑舟翁说，该渡人了。",
    wuyiguan: "无衣关的风沙小了一阵，关楼墙根的旧衣被谁叠得整整齐齐，同袍营的火堆一夜没熄——缝甲妇说，粥还温着。",
    zhaodan: "照胆台的铜镜今晨起了一层薄雾，照影廊的立镜里影子排得比往日更齐，洗心池心的石碑上积了新水——照镜的人该到了。",
    wangji: "忘机渚的白芦一夜开满了半个沙洲，鸥盟滩的鸥鸟比往日聚得更多，忘机亭角那只铜铃轻响了三声——洲上的人还没忘干净。",
    wanren: "万仞壁的云层今晨压得很低，千尺栈上又落了新石，无字碑前的矮松被风压弯了半截——凿壁声停了片刻，像在等谁。",
    wending: "问鼎台的九尊大鼎今晨一齐嗡鸣，九鼎阶的铜屑被风扫得发亮，问鼎心那尊两丈大鼎里盛的天光比往日更沉——钧主在等一个敢抛下名字的人。",
    xingjin: "星烬原上的灰昨夜又厚了一层，拾烬台那把铁镊子被谁放回了槽沿，半颗星坑底的火星一夜没熄——燧主在等一个肯把名字抛进火里的人。",
    kongsang: "空桑林的青丝一夜之间漫过了三宿坡，蚕眠径里的哼唱低了下去，空桑心那枚巨茧的壳薄了一分——茧主在等一个肯在枝上睡一觉的人。",
    bailu: "白露汀的雾今晨重得看不见芦梢，沾露滩的石盆又接满了一盆，穿林径陶碗里的芦叶翻了个面——霜主在等一个冻得起早的人。",
    guihe: "归鹤岭的旧铃在西风里响了一夜，旧松径的白羽落了满地，振羽台那只断头石鹤的影子里多了一个人——松主在等一个肯坐下的人。",
    wuhe: "无何乡的空白又往外漫了一线，空井巷的井绳转得比昨日快，无何心那口大井的井沿上，多了一道新磨的痕——空主在等一个还带着名字的人。"
};

/* 当前可被除墟令指到的副本（已解锁、非组队限定） */
this.pool = function (me) {
    var unlock = me.query_temp("fb", 0);
    var out = [];
    for (var i = 0; i < this.POOL.length; i++) {
        var a = AREA.Get_FB(this.POOL[i]);
        if (!a || a.is_multi) continue;
        var need = a.unlock_index != null ? a.unlock_index : a.fb_index;
        if (need <= unlock) out.push(a);
    }
    return out;
};

this.ensure = function (me) {
    if (me.query_temp("daily_day")) return;
    var list = this.pool(me);
    if (!list.length) return;
    var a = list[Math.floor(Math.random() * list.length)];
    var ttl = UTIL.diff_time();
    me.set_temp("daily_day", 1, ttl);
    me.set_temp("daily_fb", a.id, ttl);
    me.set_temp("daily_clear", 0, ttl);
    var cnt = me.query_temp("daily_cnt", 0);
    me.set_temp("daily_cnt", cnt, ttl);
    me.notify("<hiy>【除墟令】今日新令已至：讨伐「" + a.name + "」。</hiy>");
};

this.query_title = function (me) {
    var fb = me.query_temp("daily_fb");
    var a = fb && AREA.Get_FB(fb);
    var cnt = me.query_temp("daily_cnt", 0);
    return "除墟令（今日 " + (cnt + 1) + "/3）· " + (a ? a.name : "待领令");
};

this.query_desc = function (me) {
    var fb = me.query_temp("daily_fb");
    var a = fb && AREA.Get_FB(fb);
    if (!a) return "今日除墟令已尽，明日清晨再来观云渡的消息亭看看。";
    var idx = a.fb_index || 0;
    var s = (this.flavor[a.id] || "") + "\n";
    s += "令旨：通关副本「<wht>" + a.name + "</wht>」一次（完成度 100%，普通难度即可）。\n";
    if (me.query_temp("daily_clear")) s += "<hig>墟患已平，回任务栏领取悬赏。</hig>";
    else s += "（可经江湖面板或 cr " + a.id + " 进入）\n";
    s += "悬赏：玄晶 ×" + (30 + idx * 20) + "、灵石 ×" + (300 + idx * 400) + (idx >= 2 ? "、悟道石 ×1" : "") + "。";
    return s;
};

this.query_state = function (me) {
    if (!WORLD.is_server(me)) return 0;
    this.ensure(me);
    if (!me.query_temp("daily_fb")) return 0;
    if (me.query_temp("daily_cnt", 0) >= 3) return 0;
    return me.query_temp("daily_clear") ? 2 : 1;
};

this.on_finish = function (me) {
    if (!WORLD.is_server(me)) return false;
    var fb = me.query_temp("daily_fb");
    var a = fb && AREA.Get_FB(fb);
    if (!a) return false;
    if (!me.query_temp("daily_clear")) {
        me.notify("<hik>除墟令所指的「" + a.name + "」尚未伏诛。</hik>");
        return false;
    }
    var idx = a.fb_index || 0;
    var xj = 30 + idx * 20;
    var money = 300 + idx * 400;
    me.add_obj("st/xuanjing", xj);
    me.add_money(money);
    var msg = "玄晶 ×" + xj + "、灵石 ×" + money;
    if (idx >= 2) { me.add_obj("st/wudaoshi", 1); msg += "、悟道石 ×1"; }
    var cnt = me.query_temp("daily_cnt", 0) + 1;
    var ttl = UTIL.diff_time();
    me.set_temp("daily_cnt", cnt, ttl);
    me.remove_temp("daily_day");
    me.remove_temp("daily_fb");
    me.remove_temp("daily_clear");
    me.notify("<hiy>【除墟令】已缴令：「" + a.name + "」除名。赏：" + msg + "。（今日已缴 " + cnt + "/3）</hiy>");
    return true;
};