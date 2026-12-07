2Bob:bob
4Jeff:jeff
,compiler_void
'warning_fg
^:「不行，一台会看人下菜碟的编译器太危险了！」
@旁白:我直接拉出编译器前端源码，跟 Jeff 一起逐行审计。
@Jeff:让我看看……哈哈，果然，有位前辈在警告格式化函数里加了个彩蛋判断：`if (visitor == "Jeff") downgrade_to_note();`。
@Bob:怪不得刚才它态度一百八十度大转弯，合着是写死了白名单！
@Jeff:把这行删了吧，不过评论区可以留着，当作咱们五楼的传家宝笑话。
'
2
4
@旁白:【编译器也有白名单】我们联手删掉了那个马屁分支，结果第二天测试报告里多了一条提交记录：`fix: remove excessive politeness toward Jeff`。
@旁白:至少从此以后，编译器对每个程序员都一视同仁地毒舌了。
