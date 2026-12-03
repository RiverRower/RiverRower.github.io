---
title: MySQL 基础
icon: material-symbols:database
category:
  - 数据存储
  - MySQL
---

官网参考手册地址：https://dev.mysql.com/doc/refman/8.0/en/

## 一，历史

```text
1970年     IBM公司   研究室   存储数据  数据之间的关系
		发表一种方式
		将数据存储在表格里   表格之间的联系记录某种关系
1974年	IBM公司   研究室   研制出一套规范语言
		SEQUEL    Structured  English  QUEry  Language
1976年     SEQUEL/2   发布新版本
1980年	SQL	Structured  Query  Language
1989年
		由国际标准化组织(ISO)颁布SQL正式国际标准    SQL89标准
		现在很多的数据库厂商还在遵循沿用着这套规范

IBM公司		DB2数据库
微软公司		SQLServer数据库   Accesss数据库(Office办公软件)
Oralce公司	Oracle数据库
		MySQL数据库(最早是一家瑞典的公司MySQL)
		SUN并购了(Java语言  收购MySQL)
```

## 二，数据库基本概念及配置

#### 1，基本概念

```text
1，数据库的英文单词：DataBase，简称：DB
2，什么是数据库？		用于存储和管理数据的仓库
3，数据库的特点：
	A，持久化存储数据的，其实数据库就是一个文件系统
	B，方便存储和管理数据
	C，使用了统一的方式操作数据库--SQL
```

#### 2，MySQL配置

```text
MySQL服务启动（手动）
	1，cmd -> services.msc 打开服务的窗口
	2，使用管理员打开cmd
		net start mysql：启动mysql的服务
		net stop mysql：关闭mysql的服务

MySQL登录
	1，mysql -u root -p 密码
	2，mysql -hip -u root -p 密码
	3，mysql --host=ip --user=root -password=连接目标的密码

MySQL退出
	1，exit
	2，quit
```

#### 3，数据库的备份和还原

```text
备份：
	cmd --> mysqldump -u root -p root 数据库名 > d:/mysql111.sql(不能加分号结尾)

还原：
	cmd --> mysqldump -u root -p root 空数据库名 < d:/mysql111.sql(不能加分号结尾)
```



## 三，数据分类

SQL语言(关键字是不区分大小写  建议大家写大写的  风格统一)
	操作数据库的语言规范

```text
SQL结构化查询语言	Structured  Query  Language
	**DDL(Data  Definition  Language)数据定义语言
	     用来创建,删除,修改数据库中的对象(表格,用户,索引,视图,存储过程,触发器)
	     create创建   drop删除   alter修改
	**DML(Data Manipulation Language)数据操作语言
	     用来操作数据库表格中的具体数据
	     写数据    insert新增   delete删除   update修改
	     读数据    select查询
		  ***DQL(Data Query Language)数据查询语言
		  select       where条件  group by分组  having条件  order by排序
	DCL(Data Control Language)数据控制语言
	     用来控制用户权限		SYSDBA数据库管理员
	     (赋予)grant 权限,权限 to 用户
	     (回收)revoke 权限,权限 from 用户
	**TPL(Transcation Process Language)事务处理语言
	     (可以理解为多线程并发访问同一个文件资源 带来的安全问题)
	     begin Transcation
	     commit提交
	     rollback回滚
	     save point A 保存还原点
```


## 四，MySQL数据库的安装及卸载

```text
1.在电脑上搭建一个环境
    安装MySQL数据库
    下载安装程序
    官方网站    https://www.mysql.com
    进入官网  点击downloads选项卡   拉至页面尾部 MySQL Community Edition
    选择第一个下载链接MySQL Community Server
        MySQL Community Server 5.7
2.如何安装MySQL数据库
    我们在安装MySQL数据库的时候
    我们的身份SYSDBA身份
    提供一个默认操作数据库的超级账号

    *端口号       数据库相当于是一个服务器
        我们把自己写的表格资源存放在数据库小服务器里
        通过发送指令(SQL)   让数据库小服务器帮我们找寻需要的表格资源
        TCP/IP协议连接
        MySQL服务默认开放的端口号3306
    *需要给root账号设置一个密码
        root第一个
        root确认密码
    *数据库名字MySQL

    有可能会出现这个  按照如下提示进行操作
    connect to server    连接到服务器
    输入账号和密码    root   root   点击check   next
    ==============================
    电脑中找寻MySQL命令行  command  line  client 工具  打开
    输入root账号的密码  (root)
    显示welcome证明连接数据库成功啦

    一个服务中可以存在多个小工程(database)	
    可以利用show databases;指令显示  当前root账号能看到的所有数据库
    以后选择某一个小的database   里面创建表格  
    use database名字;
    可以利用show tables;指令显示当前的database中所有的表格

3.使用数据库时候需要注意的小问题
    MySQL数据库相当于是一个小的服务器
        先启动服务器localhost    开放一个端口3306
    如果打开命令行黑框的时候 输入密码 之后没有反应
        1.密码输入错误
        2.有可能MySQL的服务忘记开启
    删除数据库的时候  经常会忘记数据库服务的事情

=================================================

4.卸载数据库的服务
    *1.停止服务   千万不要忘记
    2.卸载产品   控制面板    应用和功能
    *3.删除注册表信息
        窗口键+R    输入指令regedit
        进入到注册表编辑器小页面
            HKEY_LOCAL_MACHINE
                  SYSTEM
            ControlSet字样的
                  Services
                先找有没有MySQL字样的信息   有就删掉
                再找EventLog  里面的 Application
    4.手动去访问当前电脑安装的目录
        还有一些文件的残留
        手动删除
        安装目录C:\Program Files   C:\Program Files (x86)
            找寻MySQL字样文件夹   有就删掉
        找到系统盘中的隐藏文件夹C:\ProgramData
            找到MySQL字样文件夹   有就删掉
    5.重启电脑
        重启电脑之后有可能还会再弹出MySQL的卸载向导
        选中  remove   execute执行

        有一些配置和注册信息才生效
        如果在安装过程中出现MySQL服务名字冲突的问题
        一定是没有卸载干净
            通常会出现
            1.卸载的时候没有停止服务
            2.注册表信息还有残留
            3.系统盘中的隐藏文件夹有残留

=================================================

5.重置root密码
	1.停止mysql服务：
		services.msc进入服务界面
	2.打开cmd窗口
		输入：mysqld --skip-grant-tables 回车.（相当于启动了一个MYSQL服务，跳过了权限认证）
	3.重新打开一个cmd窗口
		mysql -uroot -p
		输入密码: 直接回车
	4.使用数据库
		use mysql
	5.输入命令
		update user set password = password('新密码') where user = 'root';
	6.关闭两个cmd窗口
	7.在任务管理器中结束一个进程:mysqld
	8.进入到服务界面：重启Mysql服务

```



## 五，SQL语句

### **1，DDL数据定义语言**

```text
create  *alter  drop
		1.先在MySQL数据库中创建一个database
			create database 数据库名;
			建议大家起名字最好遵循之前的规范----英文   见名知义
			注意:  Java英文字母区分大小写
			          MySQL英文字母  不区分大小写(关键字  表格名字  列名字)
		2.在我们自己的database里创建table
			create table 表格名字(	public class 类的名字{----domain
			     列名  数据类型(长度),	      数据类型  名字;
			     列名  数据类型(长度),	      数据类型  名字;
			     列名  数据类型(长度)	      数据类型  名字;
			)			}
		3.数据库中的数据类型
			存储数据的方式来分类
			分为三类

			数值型
			    整数	tinyint    smallint   mediumint   *int4字节32bit    bigint
			    小数       *float 4    *double 8     decimal   numeric
			字符串
			    char字符串    *varchar可变长字符串	variable可变的
			    char(4)	         varchar(4)	数据库里面所有的字符串类型
			    a    4字节         a    1字节	使用'a'  'abc'
			    ab   4字节         ab  2字节
			    binary二进制	varbinary可变二进制
			    blob二进制大文本	text正常字符大文本
			日期/时间
			    *date日期    time时间    *datetime日期&时间    timestamp时间戳
			
		4.在自己的database中创建一个表格
			用来记录学生的信息----Student
			   学号   姓名   性别
		5.通过DDL语句修改表格的结构
			1.表格名字错啦
				alter table 原表名 rename [to] 新表名;
			2.修改原有的列(列名错啦  列类型不对  列长度不够)
				alter table 原表名 change 原列名 新列名 新类型 新长度;
			3.新增一个列
				alter table 原表名 add 新列名 新类型 新长度;
			4.删除一个原有的列
				alter table 原表名 drop 原列名;
		6.删除table   删除database
			drop table 表格名字;
			drop database 数据库名字;

创建表格字符集问题：
	create database test;
	按照以前的方式  默认创建的数据库  字符集有默认值--->latin1()
	当前数据库中的所有表格都按照这个字符集进行处理  不能存储中文
	create database test 【default character set = 'utf8'】; 
	如果不知道自己的数据库是什么字符集
	可以通过如下语句来进行查询
	select 列 from 表 where 数据库 = 名字;
	select schema_name , default_character_set_name from information_schema.schemata 
	where schema_name = '自己的数据库名';
	
	修改数据库：
		alter database 数据库名 character set 字符集 collate 校对规则;

	如果不想让数据库中所有的表格存储中文  只单纯的某一张表格需要中文
	创建表格的时候设置字符集
	create table 表名(
	   列名 类型 长度,
	   列名 类型 长度
	) character set utf8 collate utf8_general_ci;

	排序规则 utf8_general_ci;	utf8_unicode_ci;

	查询表格状态
	show table status from 数据库名 like '表名';
	
	查看数据库定义的细节
		show create database 数据库名;
```

### 2，DML数据操作语言

```text
操作的是表格中的数据信息
	写入信息(数据库中的信息发生了真实的改变)
		新增insert   删除delete   修改update
	读取信息(数据库中的信息没有发生改变  读取信息展示出来)   DQL
		查询select

	新增记录
		insert  into  表名 (列名,列名,列名) values(值,值,值);
		如果想要新增的记录是全部表格的列
		可以省略表名后面的括号内容
		但要求values后面值的个数及类型都必须与表格中列顺序 类型 个数一致
		否则添加有误
		insert into 表名字 values(值,值,值);
		如果想要同一条insert语句新增多个记录
		insert into 表名字 values(值,值,值),(值,值,值),(值,值,值);
	删除记录
		delete from 表名 [where....];
	修改记录
		update 表名 set 列=值,列=值 [where...];
	查询记录
		select 列名,列名,列名 from 表名 [where ...];
		
	  **发送给数据库一条语句
		select * from student where chinese>=95 and english>=95;
		数据库底层做的事情
		1.解析SQL
		2.从表格中全部数据都读取出来  放在数据库缓存  集合List
		3.将list集合做一个遍历循环  每一次拿到一个元素(一行记录)  条件
			假设我们的表格有7条记录
			如果只写一个where条件
			执行7次循环就可以比较出来啦

			如果有and连接不止一个条件
			先按照第一个条件先筛选
				7次循环   5条满足>95
			在按照第二个条件再筛选
				5次循环   2条满足
		4.如果以后再语句中使用了and
			尽量将条件苛刻的写在前面	提高执行效率
```

### 3，DCL数据库控制语言

```text
MySQL配置环境变量
可以利用window自带的cmd命令行窗口输入mysql指令
    mysql -u xxx -p
输入密码   xxxx
welcome mysql.......
    开始与之前所有在mysql中操作的一致
exit;

DCL数据控制语言   Data  Control  Language
		控制用户的权限
		grant赋予
		remove回收
	1.我们现在的身份是一个SYSDBA管理员   root账号
		管理员可以操作其他普通用户的权限
		通过root账号查看mysql数据库中的user表格
		记录着所有的用户信息
			user列  host列  password列  authentication_string列
	2.先创建一个新的用户
		database  table  user
		create user '用户名'@'IP' identified by '密码';
		create user 'zzt'@'localhost' identified by '123456';
		用户被创建成功啦(只有一个默认的权限  Usage 只允许登录 不允许做其他事情)
		通过这个语句show grants for '用户名'@'IP';
	3.给新的用户赋予权限
		grant 权限 on 数据库名.表 to '用户名'@'IP';
		grant all on *.* to 'zzt'@'localhost';
		赋予权限之后最好做一个刷新
		flush privileges;
	4.注销root   用新用户登录
	5.回收用户的权限
		Usage
		revoke 权限 on 数据库名.表名 from '用户名'@'IP';
	6.修改用户的密码
		update user表 set authentication_string = password('123') where user = 'zzt';
	7.删除用户
		drop user '用户名'@'IP';
		drop user 'zzt'@'localhost';
================================================================
	常用的mysql权限如下：
	数据库/数据表/数据列权限：
		Create		建立新的数据库或数据表
		Alter		修改已存在的数据表(例如增加/删除列)
		Drop		删除数据表或数据库
		Insert		增加表的记录
		Delete		删除表的记录
		Update		修改表中已存在的记录
		Select		显示/搜索表的记录
		-----------------------------------
		References	允许创建外键
		Index		建立或删除索引
		Create View	允许创建视图
		Create Routine	允许创建存储过程和包
		Execute		允许执行存储过程和包
		Trigger		允许操作触发器
		Create User	允许更改、创建、删除、重命名用户和收回所有权限
	全局管理MySQL用户权限：
		Grant Option	允许向其他用户授予或移除权限
		Show View	允许执行SHOW CREATE VIEW语句
		Show Databases	允许账户执行SHOW DATABASE语句来查看数据库
		Lock Table	允许执行LOCK TABLES语句来锁定表
		File		在MySQL服务器上读写文件
		Process		显示或杀死属于其它用户的服务线程
		Reload		重载访问控制表，刷新日志等
		ShutDown	关闭MySQL服务
	特别的权限：
		All		允许做任何事(和root一样)
		Usage		只允许登录，其它什么也不允许做
```



### 4，常用关键字

#### 条件筛选  where

```text
1.除了insert以外的其他三个语句都可以做筛选
		where是一个关键字  拼接在除了insert语句以外的其他语句基本结构之后
		delete from 表 where.....;
		update 表 set 列=值 where...;
		select 列 form 表 where...;
2.筛选用来筛出符合条件的记录行数
		并不是控制显示的列
3.按照某一个列或者是某一些条件进行筛选
		列  满足一定条件
4.where后面具体怎么使用  连接什么东西
		1.比较运算符号  >  >=  <  <=  !=  =
		2.算数运算符号  +  -  *  /
		3.逻辑运算符号  and  or  not
			如果and和or同时出现   and优先级别更高
		4.[not ] between and
			包含前后两端的值
		5.[not] in	
			如下的条件满足一个就可以
		6.like
			查询像什么一样  模糊查询
			%   用来代替0-n个字符
			_     用来代替1个字符(有且只有一个)
```

#### 排序 order by

```text
连接在查询的语句之后的
    order by 列
    升序排列  asc  默认就是升序  可以省略不写
    降序排列  desc
```

#### 去重复 distinct

```text
distinct 列   如果有一样的列信息   将一样的信息合并
	行数会减少   查询的没一个列  行数个数需要一致
distinct 列,列  如果有两个以上的列  将两个或多个列的组合当做整体
	如果整体有一样的信息  则才会去重复  否则就全部显示
	
select distinct sex from student;
```

#### 分组

```text
分组函数+分组条件
	分组函数
		count()
		max()    min()    avg()    sum()
	分组条件
		group by 列
		如果SQL语句中一旦搭配了分组条件
		能展示的信息只有两种
		   分组条件   分组函数
```

#### in, any, some, all

```text
in	满足查询子集中的某一个即可	默认=比较
		in后面的自己内   可以是常量固定值
		也可以是通过另一条sql语句查询出来的结果 
		in()    not in ();

	如下的三个使用起来与in类似    查询是否满足后面的子集中的条件
	关键字的后面不允许写固定值    只允许写sql语句(只能通过嵌套来获取子集)
any	满足查询子集中的某一个即可	>any   <any    =any(结果与in)   !=any
some	与any完全一致
all	满足查询子集中的全部才可以	>all     <all      =all     !=all(结果与not in)
```

#### 并集操作 union,  union all

```text
集合操作    并集   (oracle数据库有-->交集intersect   差集minus)
union(结合 合并的意思  并集)

有两张表格    学生信息    老师信息
我们的学校想要召开运动会
学校想要给所有的老师和同学都准备统一的服装
这时候就需要统计全学校所有的人的信息

select tid,tname,tsex from teacher union select sid,sname,ssex from student;

1.要求前后两个查询子集的列数是一致
2.类型没有要求
3.拼接后显示的列名是前一个子集默认的列名
*4.注意  union和union all的区别
    union合并后做去重复的处理	性能比较慢
              如果产生重复元素   记录的是第一次出现的那一行
    union all 将两个查询的字节直接做合并
              不做任何处理   性能比较快
              建议以后尽量使用union all来进行合并处理
```

### 分页 limit

```text
limit a,b;	注意:与函数使用区分    instr(ename,'A');  1第一个出现   0没有
		a想要显示的起始行索引  包括此行  (偏移量)  从0开始
		b想要显示的行数
		(Oracle数据库分页使用伪列level rowid rownum)
```



## 六，函数

```text
函数----数据库定义好的(JAVA API中的方法)
1.可以理解为函数就是以前我们Java中定义的方法
    MySQL数据库的函数都有返回值
    函数不一定都有参数列表  now();
2.函数需要调用才能执行	没有对象	函数直接放置在语句中相当于调用
3.函数可以放置在什么位置上
    查询中用来显示的部分--->select 函数(列) from 表格
    条件筛选的后面	--->select 列 from 表格 where sal > 函数(值)
4.参考手册来进行学习
	按照函数功能来进行划分
	比较函数和操作符
	
	控制流程函数
	
	字符串函数
	
	数值函数
	
	日期和时间函数
	
	Cast函数和操作符
	
	其他函数
```

```sqlite
-- 函数
-- 1，比较函数和操作符
-- <=>
SELECT 1 <=> 1, 1<=>NULL, NULL<=>NULL;

-- is boolean_value   is not boolean_value   根据一个布尔值来检验一个值，在这里，布尔值可以是 TRUE、FALSE 或 UNKNOWN
SELECT 1 IS TRUE, 0 IS NOT FALSE , NULL IS UNKNOWN;

-- is null   is not null
SELECT 1 IS NULL, 0 IS NULL, NULL IS NULL;

-- expr between min and max
-- expr not between min and max
SELECT 1 BETWEEN 1 AND 2;

-- expr not between min and max

-- coalesce(value,...) 返回值为列表当中第一个非Null值，在没有非Null值的情况下返回值为Null
-- least(value1,value2,...)
SELECT COALESCE(NULL,NULL,90);

-- expr in (value,...)
-- expr not in (value,...)

-- isnull(expr)
SELECT ISNULL(1), ISNULL(NULL);

-- interval(N, N1, N2, N3,...)  查找位置，使用二分法查找
SELECT INTERVAL(23, 1, 15, 17, 30, 44, 200);

-- 2，控制流程函数
/*
	case value
	when [compare-value] then result
	[when [compare-value] then result ...]
	[eles result]
	end
*/
/*
	case
	when [condition] then result
	[when [condition] then result ...]
	[else result]
	end
*/
SELECT 
CASE 1 WHEN 1 THEN 'one'
WHEN 2 THEN 'two' ELSE 'more' END;

SELECT 
CASE WHEN 1 > 0 THEN 'true' ELSE 'false' END;

-- if(expr1,expr2,expr3)
SELECT IF(1>2,2,3);

-- ifnull(expr1,expr2)
SELECT IFNULL(NULL, 2);

-- nullif(expr1,expr2)  如果 expr1 = expr2 成立，那么返回值为 NULL，否则返回值为 expr1 。这和 CASE WHEN expr1 = expr2 THEN NULL ELSE expr1 END 相同
SELECT NULLIF(1, 2);

-- 3.字符串函数
-- ascii(str)  返回值为字符串 str 的最左字符的数值
SELECT ASCII('as');

-- bin(N)  返回N的二进制的字符串表示
SELECT BIN(12);

-- bit_length(str)  返回值为二进制的字符串的str长度
SELECT BIT_LENGTH('text');

-- concat(str1, str2, ...)
SELECT CONCAT('My', 'S', 'QL');

-- concat_ws(separator, str1, str2, ...)
SELECT CONCAT_WS(',', 'First name', 'Second name', 'Last Name');

-- elt(N, str1, str2, str3, ...)
SELECT ELT(1,'ej', 'hejs', 'hej', 'foo');

-- repeat(str, count)  重复
SELECT REPEAT('MySQL', 3);

-- replace(str, from_str, to_str)
SELECT REPLACE('www.mysql.com', 'w', 'Ww');

-- reverse(str)
SELECT REVERSE('abc');

-- right(str, len)
SELECT RIGHT('foobarbar', 4);

-- rpad(str, len, padstr)
SELECT RPAD('hi', 5, '?');

-- rtrim(str)
SELECT RTRIM('barbar   ');
SELECT LTRIM('   barbar');

-- substring(str, pos),
-- substring(str, from pos),
-- substring(str, pos, len),
-- substring(str from pos for len)
SELECT SUBSTRING('Sakila', -5, 3);

-- substring_index(str, delim, count)
SELECT SUBSTRING_INDEX('www.mysql.com', '.', 2);

-- trim([{both | leading | trailing} [remstr] from ] str)    trim(remstr from ] str)
SELECT TRIM('   bar   ');
SELECT TRIM(LEADING 'x' FROM 'xxxbarxxx');
SELECT TRIM(BOTH 'x' FROM 'xxxbarxxx');
SELECT TRIM(TRAILING 'xyz' FROM 'barxxyz');

-- ucase(str) 转大写
-- lower(str) 转小写
SELECT UCASE('absdf');
SELECT LOWER('SAFDSD');

-- upper(str)  转大写
SELECT UPPER('Hej');

-- 数值函数
-- div 整数除法
SELECT 5 DIV 2;
SELECT 6 DIV 3;

-- abs(x) 绝对值
SELECT ABS(-100);

-- exp(x)  返回e的x乘方后的值(自然对数的底)
SELECT EXP(2);
SELECT EXP(-2);
SELECT EXP(0);

-- floor(x)  返回不大于x的最大整数值
SELECT FLOOR(1.23);
SELECT FLOOR(-1.23);

-- mod(n, m) 模操作
SELECT MOD(234, 10);

-- pow(x, y), power(x, y)  返回x的y乘方的结果值
SELECT POW(2, 2);
SELECT POW(2, -2);

-- rand() rand(n)  若已指定一个整数参数 N ，则它被用作种子值，用来产生重复序列
SELECT RAND(20);
SELECT RAND(10);

-- round(x) round(x,d)
SELECT ROUND(-1.23);
SELECT ROUND(1.234, 0);

-- sign(x)  返回参数作为-1， 0 或 1的符号， 取决于x的值的负，零或正
SELECT SIGN(-32);
SELECT SIGN(0);
SELECT SIGN(23);

-- truncat(x,d)  返回被舍去至小数点后d位的数字x
SELECT TRUNCATE(1.233,1);
SELECT TRUNCATE(1.999,1);

-- 3，日期和时间函数
-- curdate()  返回当前日期
SELECT CURDATE();

SELECT CURRENT_DATE();

-- curtime()  返回当前时间
SELECT CURTIME();

SELECT CURRENT_TIME();

-- now()  返回当前日期时间
SELECT NOW();

SELECT CURRENT_TIMESTAMP();

-- date(expr) 提取日期或时间日期表达式expr中的日期部分
SELECT DATE('2001-01-01 12:00:00');

-- date_format(date, format)
SELECT DATE_FORMAT('1997-10-04 22:23:00', '%W %M %Y');
SELECT DATE_FORMAT('1997-10-04 22:23:00', '%D %y %a %d %m %b %j');

-- day(date)
-- dayofmonth(date)
SELECT DAYOFMONTH('1998-02-03');

-- dayname(date)
SELECT DAYNAME('1998-02-05');

-- dayofweek(date)

-- dayofyear(date)

-- hour(time)
SELECT HOUR('10:05:03');

-- minute(time)

-- month(date)
-- monthname(date)
SELECT MONTH('1998-02-03');

-- quarter(date)  返回date对应的一年中的季度值
SELECT QUARTER('98-12-01');

-- second(time)

--  week(date)
-- weekday(date)

-- weekofyear(date)
-- year(date)

-- 4，其他函数
-- uuid()  返回一个通用的唯一标识符
SELECT UUID();


```

## 七，操作符优先级

```text
以下列表显示了操作符优先级的由低到高的顺序。排列在同一行的操作符具有相同的优先级。
:=
||, OR, XOR
&&, AND
NOT
BETWEEN, CASE, WHEN, THEN, ELSE
=, <=>, >=, >, <=, <, <>, !=, IS, LIKE, REGEXP, IN
|
&
<<, >>
-, +
*, /, DIV, %, MOD
^
- (一元减号), ~ (一元比特反转)
!
BINARY, COLLATE
注释：假如 HIGH_NOT_PRECEDENCE SQL 模式被激活，则 NOT 的优先级同 the !操作符相同。
```

## 八，约束

### 1，主键约束

```text
每个表格内，只能有一个列被设置为主键约束
主键约束通常是用来标记表格中数据的唯一存在
主键约束要求当前的列		不能为Null值
主键约束要求当前的列		值是唯一存在的，不能重复
	alter table 表名 add constraint 约束名字 约束类型 (列);
	alter table myclass add constraint pk_myclass primary key (classid);
添加好主键约束后 可以通过如下语句查看
		desc 表名;------>description描述
		show keys from 表名;
发现自己定义的主键名字没有用上 可以简写为
	alter table 表名 add primary key (classid);
添加主键后若想要让主键自增
	alter table 表名 modify classid int(4) auto_increment;
	alter table 表名 change classid classid int(4) auto_increment;
没有做起始值的说明	主键列的值会从1开始
	alter table 表名 auto_increment = 10;
删除主键约束
	alter table 表名 drop primary key;
注意:删除主键约束以后   不重复的特性取消了   非空特性还在
    alter table myclass modify classid int (4) null;
```

### 2，唯一约束

```text
可以为表格中的某一个列添加唯一约束    约束与主键类似
唯一约束表示的是列的值    不能重复     可以为空
唯一约束在表格中可以存在多个列  
	alter table 表名 add constraint 约束名 约束类型 (列); 
	alter table myclass add constraint uk_myclass unique [key] (loc);
可以简写为如下效果
	alter table myclass add unique key(loc);   约束名默认的列名
删除唯一约束
	alter table myclass drop index 约束名;
```

### 3，非空约束

```text
在表格中的某一个列上添加非空约束
当前列的值不能为null
	alter table 表名 modify 原列名 原类型 原长度 [not] null default xxx;
	alter table 表名 change 原列名 原列名 原类型 原长度 [not] null default xxx;
```

### 4，外键约束

```text
表格中可以有多个列被设置为外键约束
当前列的值可以为空    可以重复
当前列的值不能随便的填写    值去另外一张表格内寻找
外键是当前列的值受到另外一张表格某一个列的影响
另外一张表格的列   是唯一约束(主键 唯一)
1.添加外键约束
    alter table 表名字 add constraint fk_当前表_关联表 foreign key(列) references 另一个表(列);
2.通过show keys from 表;    desc 表;     show create table 表名;
    PRI  UNI  MUL---->multiple(多样 并联)
3.删除外键约束
    alter table 表名字 drop foreign key 约束名字;
    注意:通过上述语句其实已经将外键约束删掉了
            自动在当前表格内添加一个新的key
            需要再次手动将这个生成的key删掉   外键约束才真的删除干净
    alter table 表名字 drop key 约束名字;
----------------------------------------------------------------------------------
    alter table student add foreign key(列) references 另一个表(列);
    注意:  如果是简写的效果添加外键   外键的名字不是默认列名  student_ibfk_1
    alter table student drop foreign key student_ibfk_1;
    alter table student drop key classid;
```

### 5，检查约束（Oracle中使用）

```text
列在存值的时候做一个细致的检查  范围是否合理
    alter table student add constraint ck_sage check(sage>15  and sage<30);
```

## 九，联合查询

```text
广义笛卡尔积---->进行条件筛选---->等值连接
    广义笛卡尔积将两张表格或多张表格  进行无条件的拼接
    在拼接后的一张大表格的基础上进行了where的筛选
    刚才我们的拼接 emp  dept 一对多的对应关系
    如果没有关系的两张表格  能否拼接呢?   任何表格都可以
    select * from A,  B  where 条件
*外连接
    select * from A left/right [outer] join B  on  条件
    1.两张表格A和B  取决于谁的数据在左边显示
        A表格先出现   A左边显示
        B表格后出现   B右边显示
    2.left和right来控制以哪一个表格的数据作为基准
        作为基准的表格数据必须全部显示出来
        非基准的表格按照on条件与之拼接
        若找到条件拼接  则正常显示   若找不到满足条件的则 null	
内连接(自连接)
    select * from A inner join B on 条件
    在当前表格中再次查询当前表格的信息
    mgr  =  empno
```

## 十，设计范式

```text
数据库设计的范式---表之间的关系

设计数据库时，遵循的不同规范，这些规范统称为范式
范式的目的是为了减少数据库中的冗余，管理表格的时候变得容易(修改，删除)
查询的时候可能就涉及到表格联合的问题(性能)

Normal Form(标准化形式--普通范式)

1NF
       要求数据保证原子性
       每一个表格的没一个列都是不可分割  (行列交叉点的单元格内只存储一个数据)
       每一个表格必须有主键约束  (快速查询某一行记录)
2NF
       在满足第一范式的前提下
       不允许出现部分依赖性
        (非主键列不能受到主键列或主键的一部分影响)	
3NF
       在满足前两个范式的前提下
       不允许出现传递依赖性
       (非主键列不能受到非主键列或非主键的一部分影响)
```

## 十一，事务

```text
事务的四大特性(ACID)
	A:Atomicity---->原子性
		一个事务中的所有操作是一个整体，不可再分
		事务中的所有操作要么都成功，要么都失败
	C:Consistency--->一致性
		一个用户操作了数据，提交以后
		另一个用户看到的数据与之前用户看到的效果是一致
	*I:Isolation---->隔离性----->(事务隔离级别)
		指的是多个用户并发访问数据库时
		一个用户操作数据库，另一个用户不能有所干扰
		多个用户之间的数据事务操作要互相隔离
	D:Durability--->持久性
		指的是一个用户操作数据的事务一旦被提交(缓存-->文件)
		他对数据库底层真实的改变是永久性的  不可返回

----------------------------------------------------------------------
mysql数据库事务管理默认的效果可以更改
    autocommit变量 = on;
    show variables like '%commit%';
    show variables like 'autocommit';
    set autocommit = off;  设置自动提交关闭

1.开启一个事务
    每一次执行的一条sql语句之前
    mysql数据库都会默认的开启
    begin;      start transaction;
2.执行操作
    insert  update  delete
    select
    可能不止一条语句
3.事务的处理
    提交/回滚/保存还原点
    mysql数据库会默认的执行提交事务

-----------------------------------------------------
事务的隔离性可能会产生多线程并发操作同一个数据库表格的问题
会带来数据的安全隐患
1.脏读
    一个人读到了另外一个人还没有提交的数据
    A B在操作同一张表格
    A修改了数据，还没有提交，B读取到了
    A不提交了，回滚回来，B刚刚读取到的那些数据就是无用的----脏数据
2.不可重复读
    A B在操作同一个表格
    A先读取了一些数据，读完之后B此时将数据做了修改/删除
    A再按照之前的条件重新读一遍，与第一次读取的不一致
3.幻读(虚读)
    A B在操作同一个表格
    A先读取了一些数据，读完之后B此时将数据做了新增
    A再按照之前的条件重新读一遍，与第一次读取的不一致

需要考虑事务的隔离级别
    Serializable	最高  可以避免所有出现的问题  性能很慢
    Repeatable Read	可重复读	  (避免脏读，不可重复读)
    Read Committed	读已提交	  (避免脏读)
    Read UnCommitted 读取未提交  (所有效果均无法保证)

MySQL数据库提供默认隔离级别  Repeatable Read
Oracle数据库提供默认隔离级别  Read Committed

可以修改数据库中的隔离级别
set session transaction isolation level xxx;
如果不放心可以查看
select @@tx_isolation;
```

## 十二，索引对比

|                          |                 MyISAM                  |              InnDB              |
| :----------------------: | :-------------------------------------: | :-----------------------------: |
|           事务           |                 不支持                  |              支持               |
|         读写效率         |                   高                    |               低                |
|         全文索引         |                  支持                   |             不支持              |
|           外键           |                 不支持                  |              支持               |
|            锁            |                  表锁                   |              行锁               |
|       文件存储形式       | *.MYD(索引文件)  *.MYI(数据文件)  *.FRM | *.FRM(默认为共享表空间，可修改) |
|         适用场景         |             大量select语句              |         大量update语句          |
| 删除表后数据文件是否存在 |                自动清除                 |           不自动清除            |

## 十三，Explain

```sql
explain select * from student;
```

|  id  | select_type |  table  | type | possible_keys |  key   | key_len |  ref   | rows | Extra |
| :--: | :---------: | :-----: | :--: | :-----------: | :----: | :-----: | :----: | :--: | :---: |
|  1   |   SIMPLE    | student | ALL  |    (NULL)     | (NULL) | (NULL)  | (NULL) |  1   |       |

```text
概要描述：
id:选择标识符
select_type:表示查询的类型。
table:输出结果集的表
partitions:匹配的分区
type:表示表的连接类型
possible_keys:表示查询时，可能使用的索引
key:表示实际使用的索引
key_len:索引字段的长度
ref:列与索引的比较
rows:扫描出的行数(估算的行数)
filtered:按表条件过滤的行百分比
Extra:执行情况的描述和说明
```

#### 1, id

```text
SELECT识别符。这是SELECT的查询序列号

我的理解是SQL执行的顺序的标识，SQL从大到小的执行
    1. id相同时，执行顺序由上至下
    2. 如果是子查询，id的序号会递增，id值越大优先级越高，越先被执行
    3. id如果相同，可以认为是一组，从上往下顺序执行；在所有组中，id值越大，优先级越高，越先执行
```

#### 2, select_type

```text
(1) SIMPLE(简单SELECT，不使用UNION或子查询等)
(2) PRIMARY(子查询中最外层查询，查询中若包含任何复杂的子部分，最外层的select被标记为PRIMARY)
(3) UNION(UNION中的第二个或后面的SELECT语句)
(4) DEPENDENT UNION(UNION中的第二个或后面的SELECT语句，取决于外面的查询)
(5) UNION RESULT(UNION的结果，union语句中第二个select开始后面所有select)
(6) SUBQUERY(子查询中的第一个SELECT，结果不依赖于外部查询)
(7) DEPENDENT SUBQUERY(子查询中的第一个SELECT，依赖于外部查询)
(8) DERIVED(派生表的SELECT, FROM子句的子查询)
(9) UNCACHEABLE SUBQUERY(一个子查询的结果不能被缓存，必须重新评估外链接的第一行)
```

#### 3, table

```text
显示这一步所访问数据库中表名称（显示这一行的数据是关于哪张表的），有时不是真实的表名字，可能是简称，例如上面的e，d，也可能是第几步执行的结果的简称
```

#### 4, type

```text
对表访问方式，表示MySQL在表中找到所需行的方式，又称“访问类型”。
常用的类型有： ALL、index、range、 ref、eq_ref、const、system、NULL（从左到右，性能从差到好）

ALL：Full Table Scan， MySQL将遍历全表以找到匹配的行
index: Full Index Scan，index与ALL区别为index类型只遍历索引树
range:只检索给定范围的行，使用一个索引来选择行
ref: 表示上述表的连接匹配条件，即哪些列或常量被用于查找索引列上的值
eq_ref: 类似ref，区别就在使用的索引是唯一索引，对于每个索引键值，表中只有一条记录匹配，简单来说，就是多表连接中使用primary key或者 unique key作为关联条件
const、system: 当MySQL对查询某部分进行优化，并转换为一个常量时，使用这些类型访问。如将主键置于where列表中，MySQL就能将该查询转换为一个常量，system是const类型的特例，当查询的表只有一行的情况下，使用system
NULL: MySQL在优化过程中分解语句，执行时甚至不用访问表或索引，例如从一个索引列里选取最小值可以通过单独索引查找完成。
```

#### 5, possible_keys

```text
指出MySQL能使用哪个索引在表中找到记录，查询涉及到的字段上若存在索引，则该索引将被列出，但不一定被查询使用（该查询可以利用的索引，如果没有任何索引显示 null）

该列完全独立于EXPLAIN输出所示的表的次序。这意味着在possible_keys中的某些键实际上不能按生成的表次序使用。
如果该列是NULL，则没有相关的索引。在这种情况下，可以通过检查WHERE子句看是否它引用某些列或适合索引的列来提高你的查询性能。如果是这样，创造一个适当的索引并且再次用EXPLAIN检查查询
```

#### 6, key

```text
key列显示MySQL实际决定使用的键（索引），必然包含在possible_keys中

如果没有选择索引，键是NULL。要想强制MySQL使用或忽视possible_keys列中的索引，在查询中使用FORCE INDEX、USE INDEX或者IGNORE INDEX
```

#### 7, key_len

```text
表示索引中使用的字节数，可通过该列计算查询中使用的索引的长度（key_len显示的值为索引字段的最大可能长度，并非实际使用长度，即key_len是根据表定义计算而得，不是通过表内检索出的）

不损失精确性的情况下，长度越短越好 
```

#### 8, ref

```text
列与索引的比较，表示上述表的连接匹配条件，即哪些列或常量被用于查找索引列上的值
```

#### 9, rows

```text
估算出结果集行数，表示MySQL根据表统计信息及索引选用情况，估算的找到所需的记录所需要读取的行数
```

#### 10, Extra

```text
该列包含MySQL解决查询的详细信息,有以下几种情况：

Using where:不用读取表中所有信息，仅通过索引就可以获取所需数据，这发生在对表的全部的请求列都是同一个索引的部分的时候，表示mysql服务器将在存储引擎检索行后再进行过滤
Using temporary：表示MySQL需要使用临时表来存储结果集，常见于排序和分组查询，常见 group by ; order by
Using filesort：当Query中包含 order by 操作，而且无法利用索引完成的排序操作称为“文件排序”

-- 例：测试Extra的filesort
explain select * from emp order by name;

Using join buffer：改值强调了在获取连接条件时没有使用索引，并且需要连接缓冲区来存储中间结果。如果出现了这个值，那应该注意，根据查询的具体情况可能需要添加索引来改进能。
Impossible where：这个值强调了where语句会导致没有符合条件的行（通过收集统计信息不可能存在结果）。
Select tables optimized away：这个值意味着仅通过使用索引，优化器可能仅从聚合函数结果中返回一行
No tables used：Query语句中使用from dual 或不含任何from子句

-- 例： explain select now() from dual;
```

#### 11, 总结

```text
• EXPLAIN不会告诉你关于触发器、存储过程的信息或用户自定义函数对查询的影响情况
• EXPLAIN不考虑各种Cache
• EXPLAIN不能显示MySQL在执行查询时所作的优化工作
• 部分统计信息是估算的，并非精确值
• EXPALIN只能解释SELECT操作，其他操作要重写为SELECT后查看执行计划。
```

## 十四，慢查询

```text
1、已经执⾏完成的SQL
    查看慢查询是否开启
    show VARIABLES like 'slow_query_log';
    慢查询的⽇志存放位置
    show VARIABLES like 'slow_query_log_file';
    慢查询的时间 
    show VARIABLES like 'long_query_time';
2、正在执⾏的SQL
    show processlist
    mysqldumpslow
    mysqldumpslow -s r -t 10 /var/lib/mysql/localhost-slow.log
    pt-query-digest
    pt-query-digest --explain u=root,p=123456 /var/lib/mysql/localhost-slow.log
```

## 十五，MySQL锁

#### 1，共享锁（读锁，S锁）

```sql
begin;
select * from lock1 where id = 3 lock in share mode;
commit;
-----------------------  innDB引擎默认是行锁

begin;
select * from lock1 where id = 3 lock in share mode;
update lock1 set num = 45 where id = 4;
commit;
```

<!-- 原图缺失：typora_image\v2-a251449b6e3181eb7e722946787ec298_720w.png -->

```text
	共享锁又称读锁，简称S锁；当一个事务为数据加上读锁之后，其他事务只能对该数据加读锁，而不能对数据加写锁，直到所有的读锁释放之后其他事务才能对其进行加持写锁。
	共享锁的特性主要是为了支持并发的读取数据，读取数据的时候不支持修改，避免出现重复读的问题。
```



#### 2，排他锁（写锁，X锁）

```text
	排他锁又称写锁，简称X锁；当一个事务为数据加上写锁时，其他请求将不能再为数据加任何锁，直到该锁释放之后，其他事务才能对数据进行加锁。
	排他锁的目的是在数据修改时候，不允许其他人同时修改，也不允许其他人读取。避免了出现脏数据和脏读的问题。
```

<!-- 原图缺失：typora_image\v2-9a6d8e8fe84799b2288cbb4fa2f27f6e_720w.png -->

#### 3，意向锁

```text
意向排它锁(IX)
意向共享锁(IS)
表锁、IX和IS相互之间都兼容
```

#### 4，临键锁

```text
Next-key，左开右闭，范围查询并且有数据命中

临键锁也属于行锁的一种，并且它是INNODB的行锁默认算法，总结来说它就是记录锁和间隙锁的组合，临键锁会把查询出来的记录锁住，同时也会把该范围查询内的所有间隙空间也会锁住，再之它会把相邻的下一个区间也会锁住。

触发条件：范围查询并命中，查询命中了索引。

临键锁的作用：结合记录锁和间隙锁的特性，临键锁避免了在范围查询时出现脏读、重复读、幻读问题。加了临键锁之后，在范围区间内数据不允许被修改和插入。
```

#### 5，间隙锁

```text
间隙锁属于行锁中的一种，间隙锁是在事务加锁后其锁住的是表记录的某一个区间，当表的相邻ID之间出现空隙则会形成一个区间，遵循左开右闭原则。

触发条件：范围查询并且查询未命中记录，查询条件必须命中索引、间隙锁只会出现在REPEATABLE_READ（重复读)的事务级别中。

例如：对应上图的表执行select * from user_info where id>1 and id<4 for update(这里的id是唯一索引) ，这个SQL查询不到对应的记录，那么此时会使用间隙锁。

间隙锁作用：防止幻读问题，事务并发的时候，如果没有间隙锁，就会发生如下图的问题，在同一个事务里，A事务的两次查询出的结果会不一样。
```





## 数据库部分差索引,视图，存储过程，几种锁的理解
