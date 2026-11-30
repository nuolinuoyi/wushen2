// 允许按名称/路径查找物件（原版只支持内部 id，命令行玩家无法用名字选中目标）
ITEM.prototype.find_obj_byid = function (items, oid) {
    if (!items || !oid) return;
    for (var i = 0; i < items.length; i++) {
        if (items[i].id === oid) return items[i];
    }
    for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (!it) continue;
        if (it.name === oid) return it;
        if (it.path === oid) return it;
    }
    for (var i = 0; i < items.length; i++) {
        var it = items[i];
        if (!it || !it.name) continue;
        if (it.name.indexOf(oid) >= 0) return it;
    }
}
