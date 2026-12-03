---
title: JDBC 基础
icon: fa6-brands:java
category:
  - 数据存储
  - MySQL
---

## 一，初识

```text
1，JDBC --> Java DataBase Connectivity
    可以理解为以前的 Socket桥梁    流读写数据库
    确切的说JDBC是Java平台提供的一套统一的执行规范/标准(接口)
    每一个不同厂商生产的数据库产品，都实现了此规范
2，作用：
	A，负责产生连接
	B，传送SQL指令
	C，处理相应信息
	D，处理事务
3，JDBC驱动类型
	JDBC-ODBC   每一个客户机都需要安装   很耗费空间  管理不方便
	JDBC-Native  类似第一种，每一个客户机安装，调用本地原生C/C++，具体到某一个数据库，想要改变，需要改变底层代码实现
	JDBC-Net       使用了标准的Socket通信，不需要每一个客户机都进行安装，相对比较灵活
	纯JavaJDBC    一个纯粹的基于Socket进行的通信，不需要安装客户机上，每一个数据库的厂商自身提供的
4，找到MySQL数据的JDBC驱动包
	下载驱动包
		去官方网站https://www.mysql.com
			Downloads选项卡
			Community社区
				MySQL Connectors选项
				Connector/J下载位置
				需要选择下载的对应操作系统   选择倒数第二个 平台独立
		解压zip包
			找到一个mysql-connector-java-5.1.47.jar	
5，JDBC六部曲
	A，导包(将找到的这个jar文件包导入到Java工程里)
		在我们的工程里创建一个文件夹lib
        将mysql-connector-java.jar复制到当前工程的lib文件夹内
        做一个设置
            File-->Project Structure-->Libraries
            点击中间的+  选择Java  选择jar文件路径
	B，加载驱动
		Class.forName("com.mysql.jdbc.Driver");
	C，获取连接
		Connection conn = DriverManager.getConnection(url,user,password);
			url: jdbc:mysql://ip:port/database
	D，创建状态参数(流)
		Statement stat = conn.createStatement();
	E，执行数据库操作
		写DML--->insert delete update   (对数据库进行更新)
        executeUpdate(sql);
        读DQL---->select		    (数据库没有发生变化  我需要处理结果)
        executeQuery(sql);
	F，关闭
		close();
```

## 二，query操作

```text
执行query查询
    导包
    加载驱动
    获取连接
    创建状态参数
    执行ResultSet rs = executeQuery(String sql);	Set<Map<String,Object>>
        if(rs.next()){
            rs.getXXX(列的序号int--从开始)
            rs.getXXX("列名字");
        }
        rs.getString();可以接收任何一个列的值  什么类型都可以
        rs.getInt();不能接受其他类型 比如String
```

## 三，版本问题

```text
1.导包
2.加载驱动类的时候
    8.x   5.x版本不一致  有问题
    如果5.x版本    com.mysql.jdbc.Driver
    如果8.x版本    com.mysql.cj.jdbc.Driver
3.获取连接时候
    8.x   5.x版本不一致  有问题
    如果5.x版本    url---->  jdbc:mysql://ip:port/database名
    如果8.x版本    url---->  jdbc:mysql://ip:port/database名?serverTimezone=CST 
    
    serverTimezone=CST&useSSL=false&characterEncoding=UTF8
```

## 四，加载驱动方式

```text
1.通过反射机制
    Class.forName("类全名");----->类中的静态成员
    static特征修饰符   属性 方法 块 内部类
2.通过DriverManager静态方法注册驱动
    DriverManager.registerDriver(new Driver());	
3.通过直接创建驱动对象
    new Driver();
4.通过System类中设置属性值来加载
    System.setProperty("jdbc.driver","com.mysql.cj.jdbc.Driver");
```

## 五，操作事务

```text
1.JDBC默认的开启事务  默认的自动提交事务
2.可以自己设置手动提交事务
    conn.setAutoCommit(false);	false表示手动提交   true默认 表示自动提交
3.可以设置事务的隔离级别
    conn.setTransactionIsolation(Connection.TRANSACTION_REPEATABLE_READ);
4.事务最终的处理操作
    conn.commit();
    conn.rollback();

    Savepoint s = conn.setSavepoint("x");
                conn.rollback(s);
```

## 六，SQL注入及解决(PreparedStatement)

```text
跟字符串拼接有关
1.SQL注入
    所谓的SQL注入
    意思就是通过SQL命令 拼接其他的字符串
    让其他的那些字符串来改变原有SQL语句的执行
    最终达到欺骗服务器的效果
    里面拼接的其他字符 肯定是SQL语法认可的合法的字
    select * from atm where aname = 'xxx' and apassword = 'xxx' or '1' = '1';
2.问题产生的原因
    1.判断不严谨导致的
    2.SQL语句问题    允许拼接字符串   认为用户很不安全
    3.可以利用PreparedStatement来处理SQL

    Statement               PreparedStatment
    普通的状态	参数         预处理状态参数
    创建时不需要SQL      创建时就需要预先加载SQL语句
    此时没有执行             此时没有执行 但 底层预先处理SQL需要查询的结果  性能高
                        可以利用动态化进行参数的处理  利用?代替 数据类型及值
            好处  1.增强SQL可读性 2.可以参数动态化 3.防止SQL注入 4.提高执行性能

```

## 七，PreparedStatement下的关键字使用

```text
1.模糊查询	like   % _	
    方式一：
    	sql语句正常写   select * from emp where ename like ?;
    	pstat.setString(1,"%"+letter+"%");
    方式二：
    	sql语句改变    select * from emp where ename like "%" ? "%";
    	String sql = "select * from emp where ename like \"%\" ? \"%\"";
    	利用转义字符防止双引号冲突

```
