---
title: Nginx
icon: logos:nginx
category:
  - 工程与运维
  - Nginx
---

## 一，Nginx简介
### 1.1，什么是nginx
Nginx是高性能的HTTP和反向代理的服务器，处理并发能力十分强大， 能经受高负载的考验，有报告表明能支持高达5000个并发连接数

### 1.2，Nginx作为web服务器
Nginx 可以作为静态页面的 web 服务器，同时还支持 CGI 协议的动态语言，比如 perl、php等。但是不支持 java。Java 程序只能通过与 tomcat 配合完成。Nginx 专为性能优化而开发，性能是其最重要的考量,实现上非常注重效率

### 1.3，正向代理
Nginx 不仅可以做反向代理，实现负载均衡。还能用作正向代理来进行上网等功能。正向代理：如果把局域网外的 Internet 想象成一个巨大的资源库，则局域网中的客户端要访问 Internet，则需要通过代理服务器来访问，这种代理服务就称为正向代理

<!-- 这是一张图片，ocr 内容为：先看什么是正向代理 www.google.com www.google.com 代理服务器 不压负小学的 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625978880258-cfa63a0b-e315-4d84-bfa0-c1e13298b969.png)

需要在客户端配置代理服务器进行指定网站访问

### 1.4，反向代理
反向代理，其实对客户端对代理是无感知的，因为客户端不需要任何配置就可以访问，我们只需要将请求发送到反向代理服务器，由反向代理服务器去选择目标服务器获取数据后，再返回给客户端，此时反向代理服务器和目标服务器对外就是一个服务器，暴露的是代理服务器地址，隐藏了真实服务器IP地址

<!-- 这是一张图片，ocr 内容为：再说什么是反向代理 192.168.10.1:8080 www.atguigu.com 192.168.10.2:8080 192.168.10.3:8080 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625979126272-e70e3681-337d-4839-b426-9bbb7d35d999.png)

暴露的是代理服务器地址，隐藏了真实服务器 IP 地址

### 1.5，负载均衡
客户端发送多个请求到服务器，服务器处理请求，有一些可能要与数据库进行交互，服务器处理完毕后，再将结果返回给客户端。单个服务器解

决不了，我们增加服务器的数量，然后将请求分发到各个服务器上，将原先请求集中到单个服务器上的情况改为将请求分发到多个服务器上，将负载分发到不同的服务器，也就是我们所说的 负载均衡

<!-- 这是一张图片，ocr 内容为：负载均衡 192.168.10.1:8080 www.atguigu.com 192.168.10.2:8080 192.168.10.3:8080 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625979994210-c5be04dc-4a91-4eab-aec7-aa9614c04f38.png)

### 1.6，动静分离
为了加快网站的解析速度，可以把动态页面和静态页面由不同的服务器来解析，加快解析速度，降低原来单个服务器的压力

<!-- 这是一张图片，ocr 内容为：动静分离 (动态请求) Tomcat1 www.atguigu.com (nginx) (动态请求) Tomcat2 文件系统(所有静态资源) -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625980082000-376c2788-3feb-45c8-84ed-58638bc1d1d7.png)

## 二，Nginx的安装
需要的文件

+ pcre-8.37.tar.gz
+ openssl-1.0.1t.tar.gz
+ zlib-1.2.8.tar.gz
+ nginx-1.12.tar.gz



### 2.1，安装步骤
1. 安装pcre

wget <!-- 这是一个链接，标题为：http://downloads.sourceforge.net/project/pcre/pcre/8.37/pcre-8.37.tar.gz -->
[http://downloads.sourceforge.net/project/pcre/pcre/8.37/pcre-8.37.tar.gz](http://downloads.sourceforge.net/project/pcre/pcre/8.37/pcre-8.37.tar.gz)

解压文件

./configure 完成后，回到pcre目录下执行make && make install

2. 安装openssl、zlib

一键安装

yum -y install make zlib zlib-devel gcc-c++ libtool openssl openssl-devel

3. 安装nginx

解压缩nginx-xx.tar.gz包

进入解压缩目录，执行./configure

make && make install

### 2.2，防火墙问题
查看开放的端口号

firewall-cmd --list-all



设置开放的端口号

firewall-cmd -add-service=http --permanent

firewall-cmd --add-port=80/tcp --permanent



重启防火墙

firewall-cmd --reload

## 三，Nginx的常用命令和配置文件
### 3.1，nginx的常用命令
进入nginx目录中

cd /usr/local/nginx/sbin

#### 1. 查看nginx版本号
./nginx -v

#### 2.启动nginx
./nginx

#### 3.停止nginx
./nginx -s stop

#### 4.重新加载nginx
./nginx -s reload

### 3.2，nginx的配置文件
#### 3.2.1，nginx配置文件位置
 cd /usr/local/nginx/conf/nginx.conf

<!-- 这是一张图片，ocr 内容为：[rootostave1/j#cd/usr/local/nginx/conf [root@slavelconf]#1l 总用量68 2921:48fastcgi.con -rw-r--r--,1root root10777月 2921:48fastcgi.confdefault 10777月 -rw-r-ar--,1rootroo1 root 2921:48fastcgi 10077月 params 1root root 2921:48fastcgiparams.default 10077月 root root 2921:48koi-utf 28377月 root root 2921:48koi-win root22237月 root 51707月 1root 2921:48mime.types root 2921:48mime.types.default 51707月 1 root root 26567月 1 29 nginx.conf root 21:48 root root26567月 2921:48ng nginx.confdefault root 6367月 2921:48scgiparams root root 6367月 2921:48scgiparamsdefault 1root root 2921:48uwsgiparams 6647月 root root 2921:48uwgiparams,default 6647月 root root 2921:48win-utf 36107月 root root [rootoslavelconf]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627122889627-95f7e91b-5790-4c0f-a625-db932c1eb261.png)

配置文件中有很多#， 开头的表示注释内容，我们去掉所有以 # 开头的段落，精简之后的

内容如下：

<!-- 这是一张图片，ocr 内容为：workerproce33e3 event3s 1024: workerconnection3 http mime.types; include defaulttypeapplication/octet-stream senatile on; keepalivetimeout65: server B0: listen 1ocalnost; rname server Location/ rooT html: -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627122908823-07e112c9-c855-4af0-be41-4f9ea9a498ad.png)

根据上述文件，将nginx.conf配置文件分为三个部分：

**<u>第一部分：全局块</u>**

从配置文件开始到events块之间的内容，主要会设置一些影响nginx服务器整体运行的配置指令，主要包括配置运行nginx服务器的用户(组)，允许生成的worker process数，进程PID存放路径、日志存放路径和类型以及配置文件的引入等

如第一行配置的：

<!-- 这是一张图片，ocr 内容为：1: workerprocesse3 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627177980743-456291d6-4ad1-4265-8b02-f0da0d79e0d8.png)

这是nginx服务器并发处理服务的关键配置，work_processes值越大，可以支持的并发处理量也越多，但是会受到硬件、软件等设备的制约



**<u>第二部分：events块</u>**

<!-- 这是一张图片，ocr 内容为：event3 1024: worKerconnection3  -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627178082085-04910624-75b8-4b1e-a922-3cf25d5f0328.png)

events块涉及的指令主要影响nginx服务器与用户的网络连接，常用的设置包括是否开启对多work process下的网络连接进行序列化，是否允许同时接受多个网络连接，选取那种事件驱动模型来处理连接请求，每个word process 可以同时支持的最大连接数等。

上述图片表示每个work process支持的最大连接数为1024

这部分的配置对nginx的性能影响较大，应灵活配置



**<u>第三部分：http块</u>**

<!-- 这是一张图片，ocr 内容为：http mime.types include defaulttype application/octet-stream senatile on; keepalivetimeout 65: 10 server 11 listen 80: servernaMELocaINostE 12 13 14 Location/ 15 html: 2oot 16 indexindex.htmlindex.htm 17 1 19 500502503504/50x.html; errorpage 20 1ocation-/50x.html 21 rootntmi; 22 23  24 25 26 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627178388461-a814ea0b-d8da-4731-b679-1986e4dfeeff.png)

这是nginx服务器配置中最常用的部分，代理，缓存和日志定义等绝大多数功能和第三方模块的配置都在这里

**注意：http块也可以包括http全局块、server块**

    1. http全局块
        1. http全局块配置的指令包括文件引入、MIME-TYPE定义、日志自定义、连接超时事件、单链请求数上限等
    2. server块
        1. 这块和虚拟主机有密切关系，虚拟主机从用户角度看，和一台独立的硬件主机完全一样的，该技术的产生是为了节省互联网服务器的硬件成本
        2. 每个http块可以包括多个server块，而每个server块就相当于一个虚拟主机
        3. 每个server块也分为全局server块，以及可以同时包含多个location块
        4. 全局server块
            1. 最常见的配置是本虚拟机主机的监听配置和本虚拟主机的名称或IP配置
        5. location块
            1. 一个server块可以配置多个location块
            2. 这块的主要作用是基于nginx服务器接收到的请求字符串，对虚拟主机名称之外的字符串进行匹配，对特定的请求进行处理，地址定向、数据缓存和应答控制等功能，还有许多第三方模块的配置也在这里进行



## 四，Nginx配置反向代理
### 4.1，反向代理实例一
实现效果：使用 nginx 反向代理，访问 www .123 .com 直接跳转到 127.0.0.1:8080

#### 4.1.1，步骤
1，准备工作

在linux系统中安装tomcat，使用默认端口8080

对外开放访问的端口

firewall-cmd --add-port=808/tcp --permanent

firewall-cmd --reload

2，访问过程

<!-- 这是一张图片，ocr 内容为：ngin windows浏览器 tomcat 192.168.17.129:80 中WW.123.com 127.0.0.1:8080 windows的host文件进行配置 配置域名映射的ip地址 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627205944336-1b9da56a-6696-4276-8b95-ada3111ae746.png)

3，具体配置

第一步：在windows系统的host文件进行域名和ip对应关系的配置

<!-- 这是一张图片，ocr 内容为：计算机?Os(C) Windows drivers System32 etc 看V工具(0)帮助(H) 新建文件夹 到库中 刻录 修改日 名称 2019- HOSTS -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627206022833-5a8db152-2bde-4a93-b3e7-c252aeca6765.png)

<!-- 这是一张图片，ocr 内容为：192.168.17.129 WWw.123.com -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627206038756-8b016f0f-2e6b-4903-8fa9-5019ee02121f.png)

第二部：在nginx进行请求转发的配置（反向代理配置）

<!-- 这是一张图片，ocr 内容为：SErVer 80: listen 192.168,17.129; servername #charsetkoi8-r #access_loglogs/hostaccess.logmain; location html: root http:/127.0.0.1:8080: proxypass index.htmlindex.htm; index -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627206062651-031f458c-15e7-443e-b253-d8ea59d826f9.png)

测试

<!-- 这是一张图片，ocr 内容为：pacheTomcat/7.0.70 域名重定向http://www.123.com/ Oe Configuration Examples MailingLists Wiki Home Documentation The ApacheTomcat/7.0.70 Ifyou'reseeingthisulyidTomcat. TM RecommendedReading: SecurityConsiderationsHOW-TO ManagerApplicationHOW-TO ClusteringlSessionReplicationHOW-TO DeveloperQuickStart Realms&AAA Examples TomcatSetup FirstWebApplication JDBCDAtaSources -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627206083595-40eaeadf-0c5e-47e1-9de7-708ae0677dc9.png)

### 4.2，反向代理实例2
实现效果：使用nginx反向代理，根据访问的路径跳转到不同端口的服务中

nginx监听的端口为9001

#### 4.2.1，步骤
1，准备工作

准备两个tomcat服务器，一个8080端口，一个8081端口，创建文件夹和测试页面

2，具体配置

<!-- 这是一张图片，ocr 内容为：server 9001; listen 192.168.17.129; servername Location-/edu proxypasshttp://127.0.0.1:8080; location~Vvod http://127.0.0.1:8081 proxypass -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627207900648-96489073-2a56-4e72-8e5e-426166fe6eac.png)

开放对外访问的端口号 9001， 8080，8081

3，测试

<!-- 这是一张图片，ocr 内容为：http://192.16817.129:9001/ed http://19216817.129:9001/edu/ahm 8080!! -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627207978456-121419b2-e0ef-406e-b696-491abf74c3de.png)

### 4.3，location指令说明
该指令用于匹配URL，语法如下：

<!-- 这是一张图片，ocr 内容为：11ocationlel~l~lnnluri 3 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627210443393-8a67b327-ede9-4247-9fe2-c84ac3e72aa6.png)

1. =：用于不含正则表达式的uri前，要求请求字符串与uri严格匹配，如果匹配成功，就停止继续向下搜索并立即处理该请求
2. ~：用于表示uri包含正则表达式，并且区分大小写
3. ~*：用于表示uri包含正则表达式，并且不区分大小写
4. ^~：用于不含正则表达式的uri钱，要求nginx服务器找到标识uri和请求字符串匹配度最高的location后，立即使用此location处理请求，而不再使用location块中的正则uri和请求字符串做匹配

注意：如果uri包含正则表达式，则必须要有 ~ 或者 ~* 标识

## 五，nginx配置实例-负载均衡
### 5.1， 在 nginx 的配置文件中进行负载均衡的配置
<!-- 这是一张图片，ocr 内容为：http1 upstreammyserverf ip_hash; server115.28.52.63:8080weight server115.28.52.63:8180weight- server location/ http://myserver; proxy_pass proxy_connect_timeout10; -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627211353360-8bdb04b3-715f-40b8-98f2-5b89a547c8f6.png)

### 5.2，nginx分配服务器策略
1，轮询（默认）

每个请求按时间顺序逐一分配到不同的后端服务器，如果后端服务器down掉，能自动剔除。

2，weight

weight代表权重，默认为1，权重越高被分配的客户端越多

upstream server_pool {

server 192.168.5.21 weight = 10 ;

server 192.168.5.22 weight = 10 ;

}

3，ip_hash

每个请求按访问ip的hash结果分配。这个每个方可固定访问一个后端服务器，可以解决session的问题。例如：

upstream server_pool {

ip_hash ;

server 192.168.5.21:80 ;

server 192.168.5.22:80 ;

}

4，fair（第三方）

按后端服务器的响应时间来分配请求，响应时间短的优先分配。

upstream server_pool {

server 192.168.5.21:80 ;

server 192.168.5.22:80 ;

fair ;

}

## 六，Nginx配置实例-动静分离
Nginx 动静分离简单来说就是把动态跟静态请求分开，不能理解成只是单纯的把动态页面和静态页面物理分离。严格意义上说应该是动态请求跟静态请求分开，可以理解成使用 Nginx处理静态页面，Tomcat 处理动态页面。动静分离从目前实现角度来讲大致分为两种，一种是纯粹把静态文件独立成单独的域名，放在独立的服务器上，也是目前主流推崇的方案；另外一种方法就是动态跟静态文件混合在一起发布，通过 nginx 来分开。通过 location 指定不同的后缀名实现不同的请求转发。通过 expires 参数设置，可以使浏览器缓存过期时间，减少与服务器之前的请求和流量。具体 Expires 定义：是给一个资

源设定一个过期时间，也就是说无需去服务端验证，直接通过浏览器自身确认是否过期即可，所以不会产生额外的流量。此种方法非常适合不经常变动的资源。（如果经常更新的文件，不建议使用 Expires 来缓存），我这里设置 3d，表示在这 3 天之内访问这个 URL，发送一个请求，比对服务器该文件最后更新时间没有变化，则不会从服务器抓取，返回状态码304，如果有修改，则直接从服务器重新下载，返回状态码 200。

<!-- 这是一张图片，ocr 内容为：server iisten 80: 192.168,17.129; servername #charsetkoi8-ri 1ogs/host.access.1ogmain; #access1og Wwww/f 1ocation root/data/; indexindex.html index.htm; /image/f 1ocation root/data/i; autoindex oni -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627213817986-84cda232-e738-4eb9-a172-5f9a0d5be7d6.png)

## 七，Nginx原理与优化参数配置
### 7.1，nginx高可用
<!-- 这是一张图片，ocr 内容为：keepalived 高可用 主 MASTER nginxl 192.168.17.129 tomcat1 虚拟ip 192.168.17.50 keepalived tomcat2 备BACKUP nginx2 192.168.17.131 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627215021989-fe7d926b-33c3-48fe-95ff-c22ef01b0160.png)

1. 需要两台nginx服务器
2. 需要keepalived
3. 需要虚拟ip

### 7.2，准备工作
（1 ）需要两台服务器 192.168.17.129 和 192.168.17.131

（2 ）在两台服务器安装 nginx

（3 ）在两台服务器安装 keepalived

（4 ）使用yum命令进行安装    yum install keepalived -y

（5 ）安装之后，在etc里面生成目录keepalived，有文件keepalived.conf

### 7.3，完成高可用配置（主从配置）
#### 1，修改/etc/keepalived/keepalived.conf配置文件
```plain
global_defs {
  notification_email {
  acassen@firewall.loc
  failover@firewall.loc
  sysadmin@firewall.loc
  }
  notification_email_from Alexandre.Cassen@firewall.loc
  smtp_server 192.168.17.129
  smtp_connect_timeout 30
  router_id LVS_DEVEL
}
vrrp_script chk_http_port {
  script "/usr/local/src/nginx_check.sh"
  interval 2 #（检测脚本执行的间隔）
  weight 2
}
vrrp_instance VI_1 {
  state BACKUP # 备份服务器上将 MASTER 改为 BACKUP
  interface ens33 //网卡
  virtual_router_id 51 # 主、备机的 virtual_router_id 必须相同
  priority 90 # 主、备机取不同的优先级，主机值较大，备份机值较小
  advert_int 1
  authentication {
    auth_type PASS
    auth_pass 1111
  }
  virtual_ipaddress {
    192.168.17.50 // VRRP H 虚拟地址
  }
}
```

#### 2，在/usr/local/src添加检测脚本
```plain
#!/bin/bash
A=`ps -C nginx –no-header |wc -l`
if [ $A -eq 0 ];then
  /usr/local/nginx/sbin/nginx
  sleep 2
  if [ `ps -C nginx --no-header |wc -l` -eq 0 ];then
  	killall keepalived
  fi
fi
```

#### 3，把两台服务器上的nginx和keepalived启动
启动nginx：./nginx

启动keepalived：systemctl start keepalived.service

#### 4，最终测试
在浏览器地址栏输入 虚拟 ip 地址 192.168.17.50

<!-- 这是一张图片，ocr 内容为：ofifo ens33:<BROADCAST.ULTIT tink/etherQQ:0c:29:17:b0:34bdff:ffffffffff dynamic inet192.168.17/ ha7i1f+cCromamofcc-o inet192.168.17.50/32scope globalens33 valiucftoufeverpfereffeu link inet6fe80::58cb:67a2:182f:b4bo/64 scope validiftforeverpreferrendlftfore forever -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627216562307-e6e801c3-f839-4287-8fd0-ba21a334ce28.png)

### 7.4，Nginx的原理
#### 7.4.1，master和worker
<!-- 这是一张图片，ocr 内容为：00:00:00nginx:masterprocess nginx 13 12 3094 root 12 00:00:00nginx:workerprocess 13: 3095 3094 nobody -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627218091377-2022df79-66f3-4b4b-a9a1-fa6062fc4b1a.png)

<!-- 这是一张图片，ocr 内容为：master&worker 管理员 信号 nginx master进程 倍号 信号 信号 worKer进程 worKer进程 worKer进程 连接 连接 连接 连接 连接 连接 alient Client Client Client Client Client -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627218095236-d8e494dd-9a65-40c9-b162-b34c3b3b1eae.png)

#### 7.4.2，work如何进行工作的
<!-- 这是一张图片，ocr 内容为：client 争抢 worker Tomcat1 worker Master worker Tomcat2 管理,监控 worker "粮食"了 有新 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1627218127774-3ef22816-9b58-4de7-a16c-76b255dcb073.png)

#### 7.4.3，一个master和多个worker的好处
1. 可以使用nginx -s reload 热部署，利用nginx进行热部署操作
2. 每个work是独立的进程，如果有其中的一个worker出现问题，其他worker独立的，继续进行争抢，实现请求过程，不会造成服务中断

#### 7.4.4，设置多少个worker合适
worker数和服务器的cpu数想等是最为适宜的

#### 7.4.5，连接数worker_connection
1，发送请求，占用了worker的几个连接数？

2或者4个

2，nginx有一个master，有四个worker，每个worker支持最大的连接数1024，支持的最大并发数是多少？

    - 普通的静态访问最大并发数是：worker_connection * worker_processes / 2
    - 而如果是HTTP作为反向代理来说，最大并发数量应该是worker_connections * worker_processes /4
