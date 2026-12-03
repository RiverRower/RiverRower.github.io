---
title: Linux 基础
icon: logos:linux-tux
category:
  - 工程与运维
  - Linux
---

## 一，Linux 开山篇
### 1.1，内容
<!-- 这是一张图片，ocr 内容为：基础篇 实操篇 远程登录 开机,重启和 linux入门 用户管理 vi和vim编辑器 用户登录注销 (XShellxFtp) vm和Linux的安装) 网络配置 实用指令 定时任务调度 爵盘分区,挂载 进程管理 Linux目录结构 RPM和YUM -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1623636011397-a887432b-079b-427f-b736-f17d88a72a89.png)<!-- 这是一张图片，ocr 内容为：Linux之JavaEE定制篇 Linux之大数据定制篇 Linux之Python定制篇 Shell编程 Python专业开发平台-Ubuntu Linux搭建JavaEE环境 概述 1) Shell脚本执行方式 2) 1)JDK安装 Shell变量 3) Eclipse的安装 2) 运算符 4) 守万百下西 双宁 Ubuntu下开发Python开发环境 Tomcat的安装 条件判断 MySQL的安装 流程控制 函数 定时维护MysQL数据库 APT软件管理和远程登录 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1623636424717-3aa58453-e702-46ef-b3e5-98f15f4ed2b6.png)

### 1.2，学习linux流程
第 1 阶段：linux 环境下的基本操作命令，包括 文件操作命令(rm mkdir chmod, chown) 编辑工具

使用（vi vim）linux 用户管理(useradd userdel usermod)等

第 2 阶段：linux 的各种配置（环境变量配置，网络配置，服务配置）

第 3 阶段：linux 下如何搭建对应语言的开发环境（大数据，JavaEE, Python 等）

第 4 阶段：能编写 shell 脚本，对 Linux 服务器进行维护。

第 5 阶段：能进行安全设置，防止攻击，保障服务器正常运行，能对系统调优。

第 6 阶段：深入理解 Linux 系统（对内核有研究），熟练掌握大型网站应用架构组成、并熟悉各

个环节的部署和维护方法。

### 1.3，方法及建议
1) 高效而愉快的学习

2) 先建立一个整体框架，然后细节

3) 不需要掌握所有的 Linux 指令，要学会查询手册和百度

4) 先 know how ,再 know why

5) 计算机是一门”做中学” 的学科 ,不是会了再做，而是做了才会.

6) 适当的囫囵吞枣

7) Linux 不是编程，重点是实际操作，各种常用指令要玩的溜

## 二，基础篇 Linux 入门
### 2.1，linux 和 unix 关系一览图
<!-- 这是一张图片，ocr 内容为：Linux和Unix的关系 Unix 只社戏大鸡主机家解务器 Deanksrlchres kentompson AT&TSystemV BSD IBMAIX SunSolaris FreeBSD Minix 适用于x86的个人计]机 GNU/Linux内核 LinusToralds Fedora SUSE Ubuntu Redhat Slhuntrug Centos redhat ENTERPRISES -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1623637394726-1dd200c8-dcf0-4b0f-b85c-ed9846926dc2.png)

### 2.2，linux 和 Windows 比较
<!-- 这是一张图片，ocr 内容为：比较 Window Linux 收费且很贵 免费与收费 Linu免费或少许费用 开源自由软件,用户可以修改定制和再发布,由 数量和质里的优势,不过大部分为收费软 软件与支持 于基本免费没有资金支持,部分软件质量和体验 件;由微软官方提供支持和服务 欠缺;有全球所有的Linux开发者和自由软件社 区提供支持. 三天两头打补丁安装系统安全更新,还是 要说Linux没有安全问题,那当然是不可能的, 安全性 这一点仁者见仁智者见智,相对来说肯定比 会中病毒木马 Windows平台要更加安全 兼具图形界面操作和完全的命令行操作,可以只 普通用户基本都是纯图形界面下操作 使用习惯 使用,依靠鼠标和键盘完成一切操作, 用键盘完成一切操作,新手入门较困难,需要 些学习和指导,一旦熟练之后效率极高 用户上手容易入门简单; 开源,可定制化非常强. 可定制性 封闭的,系统可定制性很差; 支撑百度,谷歌,淘宝等应用软件和服务的, 桌面操作系统主要使用的是window. 应用场景 是后台成千上万的Linux服务器主机.世界上大 部分软件和服务都是运行在Linux之上的. -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1623637290150-0c777a95-3e36-4bec-aba0-764b14d1e6e0.png)

## 三，基础篇 VM 和 Linux 系统(CentOS)安装
### 3.1，安装 vm 和 和 Centos
1)先安装 virtual machine ,vm12

2)再安装 Linux (CentOS 6.8)

3)原理示意图，这里我们画图说明一下 VM 和 CentOS 的关系。

<!-- 这是一张图片，ocr 内容为：windows和vM和centos的关系说明 虚拟机空间 老师windows本机,母u 张三windows操作 (Centos) VM软件 VM软件 Centos系 Centos系 统[文件] 统[文件] 1.安装vm软件12 2.通过vm软件来创建一个虚拟机空间 3.通过vm软件来在创建好的虚拟空间上,安装我们的centOs操作系统 4.使用centos -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1623637927208-13d0cd88-3697-47ac-95a2-febfecfca619.png)

### 3.2，vm 软件和 CentOS 的安装软件
<!-- 这是一张图片，ocr 内容为：CentOs下载地址: 网易镜像:http://mirrors.163.comcento/6/isos 搜狐镜像:http://mirrors.sou.comceo//isos -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1623638102187-dd0a0c5f-d8f1-4acb-aa09-2cd70dc6c79b.png)

### 3.3，VM 安装的步骤
1) 去 BIOS 里修改设置开启虚拟化设备支持（f2, f10）

2) 安装虚拟机软件（vm12）

### 3.4，CentOS 安装的步骤
1) 创建虚拟机(空间)

这里在配置网络连接时，有三种形式，需要大家伙注意 ：

<!-- 这是一张图片，ocr 内容为：难点:虚拟机的网络连接三种形式的说明 Linux系统 王五 李四 1.桥连接,Linux可以和其他的系统通信.但 192.168.100.50 192.168.100.200 windows 是可能造成ip冲突 192.168.0.20 windows 教室网络环境 2.NAT:网络地址转换方式:inux可以访问外 192.168.0.40 Linux系统 网,不会造成ip冲突. 192.168.0.30 3.主机模式:你的linux是一个独立的主机, 不能访问外网 张三 windows 192.168.0.10 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1623638353493-3c6a23ff-ebb2-4899-8c3a-da5fa4d18fed.png)

2) 开始安装系统(CentOS6.8)

### 3.5，vmtools 的安装和使用
#### 3.5.1，介绍
1)可以直接粘贴命令在 windows 和 centos 系统之间

2)可以设置 windows 和 centos 的共享文件夹

3)示意图

<!-- 这是一张图片，ocr 内容为：windows操作系统 centos系统 共享文件夹 d:/myshare hello.txt 为了实现上面的功能,我们可以按照mtools工具 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624113272486-7240b95a-ecc0-446f-9e89-10e5d4c7532a.png)

#### 3.5.2，安装 vmtools 的步骤说明
1.进入 centos

2.点击 vm 菜单的->install vmware tools

3.centos 会出现一个 vm 的安装包

4.点击右键解压, 得到一个安装文件

5.进入该 vm 解压的目录 ，该文件在 /root/桌面/vmware-tools-distrib/下

6.安装 ./vmware-install.pl

7.全部使用默认设置即可

8.需要 reboot 重新启动即可生效

#### 3.5.3，使用 vmtools 来设置 windows 和 linux 的共享文件夹
    1. 菜单->vm->setting, 如图设置即可  
注意:设置选项为 always enable ,  
这样可以读写了
    2. windows 和 centos 可共享 d:/share 目录  
可以读写文件了
    3. 在 centos 的 /mnt/hgfs/ 下

## 四， Linux 的目录结构
### 4.1，基本介绍
linux 的文件系统是采用级层式的树状目录结构，在此结构中的最上层是根目录“/”，然后在此

目录下再创建其他的目录。

深刻理解 linux 树状文件目录是非常重要的，这里我给大家说明一下。

记住一句经典的话：在 Linux 世界里，一切皆文件。

<!-- 这是一张图片，ocr 内容为：boot bin dey 卜yar home lmedia lib letc lroot usr rootMaildir lroot/Desktop /usr/bin /usr/ib -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624152868925-08344a29-9990-40a7-9f1d-2b39881fda7b.png)

### 4.2，具体的目录结构
+ /bin (/user/bin、/user/local/bin)
    - 是Binary的缩写，这个目录存放着常用的使用的命令
+ /sbin (/user/sbin、/user/local/sbin)
    - s是Super User的意思，这里存放的是系统管理员使用的系统管理程序
+ /home
    - 存放普通用户的主目录，在Linux中的每个用户都有一个自己的目录，一般该目录名以用户的账号命名的
+ /root
    - 该目录为系统管理员，也成为超级权限者的用户主目录
+ /boot
    - 存在的是启动Linux时使用的一些核心文件，包括一些链接文件以及镜像文件
+ /proc
    - 这个目录是一个虚拟的目录，它是系统内存的映射，访问这个目录来获取系统信息
+ /srv
    - service缩写，该目录存放一些服务启动之后需要提取的数据
+ /sys
    - 这个是Linux2.6内核的一个很大的变化，该目录下安装了2.6内核中新出现的额一个文件系统
+ /tmp
    - 这个目录是用来存放一些临时文件的
+ /dev
    - 类似windows的设备管理器，把所有的硬件用文件的形式存储
+ /media
    - linux系统会自动识别一些设备，例如U盘，光驱等，当识别后会把设别的设备挂载到这个目录下
+ /mnt
    - 系统提供该目录是为了让用户临时挂载别的文件系统，我们可以将外部的存储挂在/mnt上，进入该目录就可以查看。d:/shareSoft
+ /opt
    - 给主机额外安装软件的所摆放的目录，如安装ORACLE数据库就可以放到该目录下
+ /user/local
    - 这是另一个给主机额外安装软件的所提供的安装目录，一般是通过编译源码方式安装的程序
+ /var
    - 这个目录中存放着不断扩充的东西，习惯将经常被修改的目录放在这个目录下。包括各种日志文件
+ /selinux [security-enhanced linux]
    - SELinux是一种安全子系统，它能控制程序智能访问特定文件

### 4.3，Linux目录总结
1) linux 的目录中有且只要一个根目录 /

2) linux 的各个目录存放的内容是规划好，不用乱放文件。

3) linux 是以文件的形式管理我们的设备，因此 linux 系统，一切皆为文件。

4) linux 的各个文件目录下存放什么内容，大家必须有一个认识。

## 五，远程登陆Linux系统
### 5.1，远程登录 Linux-Xshell5
说明: Xshell 是目前最好的远程登录到 Linux 操作的软件，流畅的速度并且完美解决了中文乱码的问题， 是目前程序员首选的软件。

Xshell [1] 是一个强大的安全终端模拟软件，它支持 SSH1, SSH2, 以及 Microsoft Windows 平台

的 TELNET 协议。

Xshell 可以在 Windows 界面下用来访问远端不同系统下的服务器，从而比较好的达到远程控制终

端的目的。

特别说明：如果希望安装好 XShell 5 就可以远程访问 Linux 系统的话，需要有一个前提，就是

Linux 启用了 SSHD 服务，该服务会监听 22 号端口。

### 5.2，远程上传下载文件 Xftp5
是一个基于 windows 平台的功能强大的 SFTP、FTP 文件传输软件。使用了 Xftp 以后，windows

用户能安全地在 UNIX/Linux 和 Windows PC 之间传输文件。(示意图)。

## 六， vi 和 vim 编辑器
### 6.1 vi 和 vim 的基本介绍
所有的 Linux 系统都会内建 vi 文本编辑器。

Vim 具有程序编辑的能力，可以看做是 Vi 的增强版本，可以主动的以字体颜色辨别语法的正确

性，方便程序设计。代码补完、编译及错误跳转等方便编程的功能特别丰富，在程序员中被广泛使用。

### 6.2 vi 和 vim 的三种常见模式
#### 6.2.1正常模式
在正常模式下，我们可以使用快捷键。

以 vim 打开一个档案就直接进入一般模式了(这是默认的模式)。在这个模式中，你可以使用『上

下左右』按键来移动光标，你可以使用『删除字符』或『删除整行』来处理档案内容， 也可以使用

『复制、贴上』来处理你的文件数据。

#### 6.2.2插入模式/编辑模式
在模式下，程序员可以输入内容。

按下 i, I, o, O, a,A, r, R 等任何一个字母之后才会进入编辑模式, 一般来说按 i 即可

#### 6.2.3命令行模式
在这个模式当中， 可以提供你相关指令，完成读取、存盘、替换、离开 vim 、显示行号等的动

作则是在此模式中达成的！

### 6.3，vi 和 vim 三种模式的相互转化图
<!-- 这是一张图片，ocr 内容为：在命令行下 #vimXxx 一般模式/正常 或者 i或者a ESC ESC 命令模式 编辑模式 :wq:9q! 在命令行下 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624160311404-f279f3cb-14d5-46b6-b30f-c9821b69ec9e.png)

### 6.4，vim 和 vi 的快捷键键盘一览图
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624160373544-ccbdbb1e-6532-489b-b9b1-d51113e5b3e8.png)

## 七，开机、重启和用户登录注销
### 7.1，关机&重启命令
#### 7.1.1，基本介绍
+ shutdown
    - shutdown -h now：表示立即关机
    - shutdown -h 1：表示1分钟后关机
    - shutdown -r now：立即重启
+ halt
    - 直接使用，效果等价于关机
+ reboot
    - 重启系统
+ syn
    - 把内存数据同步到磁盘

#### 7.1.2，细节注意
当我们关机或者重启时，都应该先执行下sync指令，把内存的数据写入磁盘，防止数据丢失

### 7.2，用户登录和注销
#### 7.2.1，基本介绍
1. 登录时尽量少用root账号，因为是系统管理员，最大的权限，避免操作失误。可以用普通用户登录，登录后再用“su - 用户名”命令来切换成系统管理员身份
2. 再提示符下输入logout即可注销用户

<!-- 这是一张图片，ocr 内容为：[rootahadoop rootahadoopi logout .Socketclose. Connectionclosing Connectionclosedbyforeignhost Disconnectdfromremotehost(12.67 Typehelp'tolearnhowtouseXshellprompt. -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624176936505-077f6c73-69ca-466f-83a8-83d5c86e8ced.png)

#### 7.2.2，细节注意
logout注销指令再图形运行级别无效，再运行级别3下有效

## 八，用户管理
### 8.1，基本介绍
<!-- 这是一张图片，ocr 内容为：Linux操作系统 用户家目录的概念 组1[rooti /home toot 目录下有各个创建的 用户对于的家目录, 当用户登录时,会自 动的进入到自己的家 xm 目录. /home/xm 组3 /home/xh -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624177263695-ab614afe-bec9-4c61-9cf4-5e518baabed5.png)

说明

1) Linux 系统是一个多用户多任务的操作系统，任何一个要使用系统资源的用户，都必须首先向

系统管理员申请一个账号，然后以这个账号的身份进入系统。

2) Linux 的用户需要至少要属于一个组。

### 8.2，添加用户
#### 8.2.1基本语法
useradd [选项] 用户名

<!-- 这是一张图片，ocr 内容为：开 # [rootahadoop1 useradd xm ~]# [rootahadoop1 ~1# rootahadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624541056530-2939ae3e-c012-493d-92cb-b84882eed6e9.png)

#### 8.2.2，细节说明
+ 当创建用户成功后，会自动的创建和用户同名的家目录
+ 也可以通过 useradd -d  指定目录  新的用户名，给新创建的用户指定家目录

<!-- 这是一张图片，ocr 内容为：rootahadoop1~1# [root@hadoop-j#usraddome/dogq -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624541233769-9d47db02-0940-402f-b88c-c1b656909b32.png)

#### 8.3，给用户指定或修改密码
基本语法

passwd  用户名

<!-- 这是一张图片，ocr 内容为：~# rootahadoop1 passwdxn 1.在工作中,密码必须复杂点 的密码 更改用户 xm 使用passwd指定密码时,界面 新的密码: 是着不到了 无效的密码:WAY过短 无效的密码:过于简单 童新输入新的密码: 所有的身份验证令牌已经成功更新. asswd: [rootahadoop1-]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624541311099-8e43f13a-034d-47ec-9a95-862c6cdc2617.png)

### 8.4，删除用户
#### 8.4.1，基本语法
userdel 用户名

#### 8.4.2，应用案例
1. 删除用户xm，但要保留家目录

<!-- 这是一张图片，ocr 内容为：rootahadoop1~1# [rootahadoop1~1#userdel Xm [rootahadoop1# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624541715867-8020a6c3-dcdb-4473-b416-b0a9f709ad13.png)

2. 删除用户xm以及用户主目录

<!-- 这是一张图片，ocr 内容为：[rootdhadoop1 home [roothadoop1 userdel-rxg home [root@hadoop home]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624541766607-859cfaee-5771-4f27-858d-538984824f00.png)

*：在删除用户时，我们一般是不会把家目录删除的

### 8.5，查询用户信息
8.5.1，基本语法

id  用户名

<!-- 这是一张图片，ocr 内容为：home]#id rootahadoop1 root 组名 uid-o(root)gid-ocoot)组-o(root) [rootahadooplhome]#idxq 所在组的ID号 id:xg:无此用户 用户id号 [rootahadoop1home]#idxh gid-501(xh)组-501(xh) uid-501(xh) [rootahadoop1home1# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624541849543-685827a7-e6b8-40f3-b736-7739a4e04d7e.png)

### 8.6，切换用户
#### 8.6.1，基本介绍及使用
在操作 Linux 中，如果当前用户的权限不够，可以通过 su - 指令，切换到高权限用户，比如 root

su  -  用户名

<!-- 这是一张图片，ocr 内容为：[rootahadoophome]# 切换到zf xf rootahadoop1home]# su [xfChadoop1-]$ [xfahadodo1~]$ [xfahadoop1-1$ 当用户的权限不足时,会给提示 [xfahadoop1-1$cd/root/ -bash:cd:/root/:权限不够 [xfahadoop1-1$ $exit 返回到原来的用户 ogout home]#cd/root/ rootahadoop1 # rootahadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624542177234-4121c460-872f-4fc1-a24c-67edb1bd53ae.png)

#### 8.6.2，注意
1)从权限高的用户切换到权限低的用户，不需要输入密码，反之需要。

2)当需要返回到原来用户时，使用 exit 指令

### 8.7，用户组
#### 8.7.1，基本介绍
类似语角色，系统可以对有共性的多个用户进行统一管理

#### 8.7.2，增加组
groupadd  组名

<!-- 这是一张图片，ocr 内容为：rootahadoop1 root@hadoop1-# root@hadoop-#goupa rootahadoop rootahadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624542639055-9bfac319-99bf-4470-b6c3-2d4c2c657f75.png)

#### 8.7.3，删除组
groupdel  组名

<!-- 这是一张图片，ocr 内容为：~# pootahadoop groupdelwudang rootahadoop rootahadoop1 # rootahadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624542672692-a7177a20-b965-424b-8bcd-28ddf15f43dc.png)

### 8.8，增加用户时直接加上组
#### 8.8.1，指令
useradd -g 组名  用户名

<!-- 这是一张图片，ocr 内容为：# rootahadoop1 groupaddwudang # [rootahadoop1 创建20用户,并 1# [rootahadoop1 且指定到wudang #useradd-gwudang [rootahadoop1 Zwj 这个组 # [rootchadoop1 [rootchadoop1-# [rootghadoop1-#idzwj uid-503(zwj)gid-50(wdng)组(dang) Trontahadoon1 1# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624542820999-b2d99032-89ed-485e-9bbe-a1f2eabad8bd.png)

### 8.9，修改用户的组
#### 8.9.1，指令
usermod -g 组名  用户名

<!-- 这是一张图片，ocr 内容为：# home shaotin rootahadoop groupadd 将zwj用户修改到 home]# rootahadoop home]# shaolin组 rootahadoop1 # home usermod-gshaolinzwj rootahadoop1 # home rootahadoop home]#idzwj rootahadoop1 gid-504(shaolin)组-504(shaolin) id-503(zwj) rootahadoop1 home]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624542880300-79af42f4-53bc-4aae-bf3f-767c6d4cb7d7.png)

### 8.10，用户与组的相关文件
+ /etc/passwd文件

用户（user）的配置文件，记录用户的各种信息

每行的含义：用户名:口令:用户标识号:组标识号:注释性描述:主目录:登录 Shell<!-- 这是一张图片，ocr 内容为：putse:x:497:496:PulseAudiosteaemon/ar/u/u sshd:x:74:74:Privilrad/r/empty/ss/ tcpdump:x:72:72:/:/sbin/nologin 用户id /bin/bash xh:x:501:501:8 1::/home/tigc 组id xF:x:502:502: 家目录 Wj]:X:503:504::/home/zwj /zwj:701n/bash shei1 33L, "/etc/passwd" -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624543499725-09a71c25-71ce-4636-bf5f-1b8bcef5a40d.png)

+ /etc/shadow文件

口令的配置文件

每行的含义：登录名:加密口令:最后一次修改时间:最小时间间隔:最大时间间隔:警告时间:不活动

时间:失效时间:标志

+ /etc/group文件

组(group)的配置文件，记录 Linux 包含的组的信息

每行含义：组名:口令:组标识号:组内用户列表

<!-- 这是一张图片，ocr 内容为：tcpdump xh:x:501: 组名 xf:x:562: 组的id wudang:x:503: shaolin:x:504: -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624543555002-546006e2-fd91-4901-a761-20bbc6a07553.png)

## 九，实用指令
### 9.1，指定运行级别
运行级别说明:

+ 0：关机
+ 1：单用户【找回丢失密码】
+ 2：多用户状态没有网络服务
+ 3：多用户装填有网络服务
+ 4：系统未使用保留给用户
+ 5：图形界面
+ 6：系统重启

常用运行界别是3和5，要修改默认的运行级别可改文件

/etc/inittab 的 id:5:initdefault:这一行中的数字

运行级别示意图：

<!-- 这是一张图片，ocr 内容为：linux系统运行级别的示意图 3:多用户有 0:关机 6:重启 网络服务 4:保留 1:单用户 系统的运行级别配置文件 (找回丢失密 letc/inittab 5:图形界面 2:多用户无 网络服务 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624752522814-90669fe4-4f1f-4e17-b8cc-1ec6488f97bc.png)

### 9.2，切换到指定运行级别的指令
#### 9.2.1，基本语法
init [012356]

<!-- 这是一张图片，ocr 内容为：Forinforimationonhowtowriteupstarteenthad upstartworks,seeinit5init(8,andinitct) Defaultrunlevel.Therunlevelsusedare: 0-halt(DoNoTsetinitdefaulttothis 1-singleusermode 2-MultiuserwithoutNFs(Thesameas,ifyoudonot 3-Fultmultiusermode 4-unused 5-x11 NOTsetinitdefaulttothis) reboot(Do 1id:5:initdefault: Letc/inittab -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624752597988-38fad615-71fe-40e1-9668-98e0c023d943.png)

#### 9.2.2应用实例
案例 1： 通过 init 来切换不同的运行级别，比如动 5->3 ， 然后关机

init 3

init 5

init 0

#### 9.2.3，面试题
如何找回 root 密码，如果我们不小心，忘记 root 密码，怎么找回。

思路： 进入到 单用户模式，然后修改 root 密码。因为进入单用户模式，root 不需要密码就可

以登录。

总结：

开机->在引导时输入 回车键-> 看到一个界面输入 e -> 看到一个新的界面，选中第二行（编辑

内核）在输入 e-> 在这行最后输入 1 ,再输入 回车键->再次输入 b ,这时就会进入到单用户模式。

这时，我们就进入到单用户模式，使用 passwd 指令来修改 root 密码。

### 9.3，帮助指令
#### 9.3.1，man获取帮助信息
man [命令或配置文件]（功能描述：获取帮助信息）

<!-- 这是一张图片，ocr 内容为：40963月 root root 40963月 2 drwxr-xr-x. rootroot #man [rootahadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624753385281-d4900c52-b9ab-4b56-ba11-1c3ee7d3fc11.png)

#### 9.3.2，help指令
help 命令（功能描述：获取shell内置命令的帮助信息）

<!-- 这是一张图片，ocr 内容为：[root@hadoop1-]#helpcd cd:cdr-Ll-p][dir] Changethesheluworkingdirectory Thedet ChangethecurrentdirectorytoDIR. UnMCha17o-io -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624753451402-d87e2fb9-7e16-4fa7-95fe-a265c903f6fc.png)

### 9.4，文件目录类
#### 9.4.1，pwd指令
+ 基本语法

pwd（功能描述：显示当前工作目录的绝对路径）

<!-- 这是一张图片，ocr 内容为：trootcdnadoop1 开 [rootahadoop1 # pwd /root # -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624753686935-4c0336c7-2373-4e44-9f3d-ca0957437129.png)

#### 9.4.2，ls指令
+ 基本语法

ls [选项] [目录或文件]

+ 常用选项

-a ：显示当前目录所有的文件和目录，包括隐藏的

-l ：以列表的方式显示信息

<!-- 这是一张图片，ocr 内容为：/root # rootahadoop1 Ok.java模板图片 Hello.javainstalt.log.sslog anaconda-ks.cfg instaiilogkoala.jpg 公共的视频文档 ipg Deser [rootchadoop1 # ls 总用量1696 1721:25anaconda-ks.cfg 12473月 root root 1801:36Desert.jpg root8459413月 root rw-r..r-.. 1802:43Hello.java 1083月 -rw-r--r--.lroot root 1721:25instalt.log 419543月 1 root root rw-r--r--. 1721:20instali.log.syslog 91543月 1 root root 424- -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624753865827-45f98af2-0ac9-4ade-896f-5ed5665e6eb4.png)

<!-- 这是一张图片，ocr 内容为：1722:50桌面 3月 4096 2rootroot drwxr-Xr  ls-al [root@hadoop 总用量1816 27 3月 1819:00 4096 dr-xr-x--. root root 40963月 23 1818:59 dr-xr-xr-X. root root 2 40963月 1721:33 abrt root drwxr-xr-x. root 12473月 1721:25 1 root anacon root 10053月 1818:55 bash 1 root root rw-- 2009 bashlo 20 185月 1 root root -rw-r--r-- 1 202009 .bash_p 1765月 root root rw-r--r-- -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624753874082-1d4aabf7-9772-498c-a194-86e22f85aaa8.png)

#### 9.4.3，cd指令
+ 基本语法

cd [参数]（功能描述：切换到指定目录）

+ 常用参数

绝对路径和相对路径

<!-- 这是一张图片，ocr 内容为：root/binbootlderletefhome,farlibhsr/medis...... lib home ar media lusr lroouDesktoplroouMfaildir fusr/lib /usr/bin 思考题: 1)当前工作目录时/root,我们希望进入到/home下 绝对路径:/home即从根目录开始定位. 相对路径:../home,从当前工作目录开始定位到需要的目录去 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624753991031-16b94f42-9ff4-44bf-9aaa-31406475c792.png)

cd ~ 或者 cd ：回到自己的家目录

cd .. 回到当前目录的上一级目录

#### 9.4.4，mkdir指令
mkdir指令用于创建目录（make directory）

+ 基本语法

mkdir [选项] 要创建的目录

+ 常用选项

-p：创建多级目录

<!-- 这是一张图片，ocr 内容为：# rootahadoop1 [roothadoop#ih/g 创建 表示在/home目录下, # dog目录 [rootahadoop1 -J#cd/home/ rootahadoop1 ls ghadoop1home]# tigerxf hel1o dog XI ZWj Tuotghadoophome# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624754212568-3a775925-36c0-42ef-b6f0-3b421fa90f75.png)

#### 9.4.5，rmdir指令
rmdir指令删除空目录

+ 基本语法

rmdir [选项] 要删除的空目录

<!-- 这是一张图片，ocr 内容为：animauj#rmdir/home/dog [rootdhadoop1 animalj# [rootdhadoop1 animalj#cd/home [roothadoop1 home]#ls [rootdhadoop tigerxf het1o xm zwj animal -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624754484652-92de186c-f910-4658-87a6-d8b42d47044b.png)

+ 使用细节

rmdir 删除的是空目录，如果目录下有内容时无法删除的。

提示：如果需要删除非空目录，需要使用 rm -rf 要删除的目录

<!-- 这是一张图片，ocr 内容为：[rootahadoop1 dog]#pwd /home/dog rmdir不能册除非空的目录 /home/dog dog]# rmdir [rootahadoop 父:自求罪空 /home/aog rmdir:删除 象晶香 可 如果希望册除非空 dog]# rootahadoop1 以使用 dog]# rm-rf/home/dog rootahadoop1 dog]# rootahadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624754515915-ce79cc4c-5748-410f-8d0d-bcb749e6a7ad.png)

#### 9.4.6，touch指令
touch指令用于创建空文件

+ 基本语法

touch  文件名称

<!-- 这是一张图片，ocr 内容为：63月 wudang4096 [rootahadoophome]#toucho.x2x home]#ls rootahadoop1 hello.txt ok2.txt hel1o ok1.txt animal rootahadoophome]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1624792521306-852c2983-48e6-4542-886f-36d0cee6adca.png)

#### 9.4.7，cp指令
cp指令拷贝文件到指定目录

+ 基本语法

cp [选项] source  dest

+ 常用选项

-r：递归复制整个文件夹

<!-- 这是一张图片，ocr 内容为：[rootdhadoop1 test home cp [rootahadoop1 home]# cdzwj 注意:一定要注意你当前 [rootahadoop1zwj]#ls 的目录位置,然后要准确 test 的定位源目录和首标目录 [rootdhadoop1zwjl#cdtest test]#ls [rootahadoop1 d.txt btxt a.txt [rootahadooptestj#pwd /home/zwj/test [rontahadonn1+os+1# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625272701416-aaea3a73-e8cb-4b5d-ae3e-798331f2a91a.png)

+ 使用细节

强制覆盖不提示的方法：\cp

<!-- 这是一张图片，ocr 内容为：[rootahadoop1home] ,择县梦 这个指令 1home]#cp-rtest/zwj/ rootahadoop1ho 县六不看担 CP:是杏覆盖"zwj/test/d.txt?" y CP:是杏覆盖"zwi/test/b.txt'? CP:是否覆盖"zwj/test/a.txt"? 黛车荐 强制覆 [root@hadoophome]# icp-rtest/_zwj/ home]# rootahadoop1 rootahadoop home]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625272894144-19ab353c-41fd-4ce8-96c8-f358b03c9375.png)

#### 9.4.8，rm指令
rm指令移除【删除】文件或目录

+ 基本语法

rm [选项] 要删除的文件或目录

+ 常用选项

-r：递归删除整个文件夹

-f：强制删除不提示

<!-- 这是一张图片，ocr 内容为：OKI [rootahadoop1 home]# rm-rfbbb home]#lS [rootahadoop ok1.t除目ktx hel1o.txt hel1o animal hama1# rontahodoan1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625273156611-992cd117-8ddd-4420-b174-4ae66ed6a71e.png)

#### 9.4.9，mv指令
mv指令移动文件与目录或重命名

+ 基本语法

mv oldNameFile newNameFile (功能描述：重命名)

mv /temp/movefile /targetFolder (功能描述：移动文件)

<!-- 这是一张图片，ocr 内容为：.rootchadoopihome# heulo.txttest he11o tiger aaa.txtanimal home]#myaaa.txt rootahadoop1 pig.txt 将aaa.xt改名 rootahadoophome]#s pig.txt eninallhellohelto.txtpig.txttesttigerxfx rootahadoopihome]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625273271800-bd53003a-6427-4f84-9b01-b9e0d4a4ca20.png)

<!-- 这是一张图片，ocr 内容为：netlo xm imaL test rootahadoop1 /root/ mvpig.txt home 将当前目录的pig.txt移动 home]#cd/root rootahadoop1 到/root root@hadoop1~1#ls 视频 公共的 anaconda-ks.cfgHello.java instatt.log.syslogOk.jaa 图片 模板 Koala.jpg instalt.log Desert.ipg pig.txt [root@hadoop1# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625273276926-cd9c5494-a09d-43af-8795-f70330d96867.png)

#### 9.4.10，cat指令
cat查看文件内容，以只读的方式打开

+ 基本语法

cat [选项] 要查看的文件

+ 常用选项

-n：显示行号

<!-- 这是一张图片，ocr 内容为：unset 以cat指令打开 78 unset pathmunge 文性,并分页 tdhadoop1 cat-n/etc/profile more 十压动活 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625273802109-613a1779-01b8-4e49-9ec2-efe2d551dc15.png)

+ 使用细节

cat只能浏览文件，不能修改文件，为了浏览方便，一般会带上管道命令  | more

cat 文件名 | more [分页浏览]

#### 9.4.11，more指令
more 指令是一个基于 VI 编辑器的文本过滤器， 它以全屏幕的方式按页显示文本文件的内容。more

指令中内置了若干快捷键，详见操作说明

+ 基本语法

more要查看的文件

<!-- 这是一张图片，ocr 内容为：sr/bin/id then op1~]# #more/etc/profile op1~]#m -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625274190809-983ff7c4-c3a9-410f-b3a3-6b604d8927d7.png)

+ 快捷键

<!-- 这是一张图片，ocr 内容为：功能递男 梁作 代衣向下翻一贡: 空白理(space) 代表向下苗[一行]: Enter 代表立刘离开more,不耳显示该文件内容. 向下滚幼一屏 Ctrl+F 返回上一屏 Ctrl+B 韵出当前行的行号 朝出文伴名和当前行的行号 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625274205518-8ca5761d-bfab-489d-b675-2ccf4548aa26.png)

#### 9.4.12，less指令
less 指令用来分屏查看文件内容，它的功能与 more 指令类似，但是比 more 指令更加强大，支持

各种显示终端。less 指令在显示文件内容时，并不是一次将整个文件加载之后才显示，而是根据显示

需要加载内容， 对于显示大型文件具有较高的效率。

+ 基本语法

less 要查看的文件

    <!-- 这是一张图片，ocr 内容为：]#cd/mpt/ opt]#ls ymware-tools-distrib 15-10.0.5-3228253.tr.z opt]#Less金庸-射雕英雄传txt精校版.txt opt]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625274387292-f57799a7-5d99-480f-9fd6-a5f853bf0dcc.png)

+ 快捷键

<!-- 这是一张图片，ocr 内容为：功能度明 梁作 向下翻动一灵: 空白涯 向下自幼一员 lpagedown] 向上自幼一贡: lpageupl] 向下按导[字串]的功能::向下查我:N:向上查我 字串 向上搜导[字串]的功能:n:向上查找:N:向下查找: 字串 高开less这个程序: -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625274387319-24500674-2d41-4123-b037-bd06105b9a8b.png)

#### 9.4.13，> 指令和 >> 指令
介绍：

>指令和>>指令

>输出重定向：会将原来的文件内容覆盖

>>追加：不会覆盖原来的文件内容，而是追加到文件的尾部

+ 基本语法

1）ls -l > 文件    （功能描述：列表的内容写入文件 a.txt 中（覆盖写））

<!-- 这是一张图片，ocr 内容为：Tolel ls-1>a.txt home]# rootahadoop1 home]# rootahadoop1 morea.txt rootahadoop1home 总量28 40963月 animal 20:09 drnxr-xr-x.3rootroot 03月 23:14a.txt rw-r--r--.1rootro root 01:06hello 03月 root -rw-r--r--.1root 1820:45hello.txt 03月 -rw-r--r--.1rootroot 1823:07mydate.txt 2153月 -rw-r--r--.1rootroot 1820:39 40963月 drwxr-xr-x.2root test root 1804:12tiger 40963月 root drwxr-xr-x.2root xf 3月 1804:45xF 4096 drwx------.4xf 500 40963月 1804:08 500 Xm drwx--. 1820:53zwj 40963月 rwx- wudang ZWi -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625278429164-6ccff400-966d-400f-9f5f-8c1229bc3a33.png)

2） ls -al >>文件 （功能描述：列表的内容追加到文件 aa.txt 的末尾）

<!-- 这是一张图片，ocr 内容为：home ootanadoop1 home]# rootahadoop1 b.txt ls-1 将1 -1显示的内容追 加到 rootahadoop 后面文件中 home] moreD.txt 总用量32 1820:09animal 40963月 rootroot drwxr-xr-x.3 5343月 1823:14a.txt -rw-r--r--1root root 03月 1823:16b.txt root rw-r--r--.1root 03月 1801:06hello rw-r--m--.1ro root root 日3月 1820:45hello.txt root root 1823:07mydate.txt 2153月 rootroot -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625278453073-f96cbbad-fd1a-416b-9c30-bb2b657008ac.png)

3）cat 文件 1 > 文件 2（功能描述：将文件 1 的内容覆盖到文件 2）

<!-- 这是一张图片，ocr 内容为：fpathmunge hadoop1home] cat/etc/profile>c.txt hadoop1home] -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625278480278-373a525a-cdf8-43a7-931a-aa297b964a86.png)

4）echo "内容" >> 文件

#### 9.4.14，echo指令
echo 输出内容到控制台

+ 基本语法

echo [选项] [输出内容]

<!-- 这是一张图片，ocr 内容为：home]# rootahadoop1 输出SPATH环不境变 homeJ#echo$PATH 量 rootahadoop1 usr/lib64/qt-3.3/bin:/usr/local/sbin:/usr/local/bi home1# rootahadoon1  -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625278618656-ca188491-c9fc-4dfd-ad34-042bcfe0e58c.png)

#### 9.4.15，head指令
head 用于显示文件的开头部分内容，默认情况下 head 指令显示文件的前 10 行内容

+ 基本语法

head 文件（功能描述：查看文件头10行的内容）

head -n 文件（功能描述：查看文件头n行的内容）

<!-- 这是一张图片，ocr 内容为：home]# rootahadoop1 head-n5/etc/profile rootahadoop1home]# /etc/profile systemwideenvironmentandsttupprogam Functionsandaliasesgoin/etc/bashrc Sroot@hadoophome]#head/et/rofile -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625278885751-c20633e9-d2a2-4ca7-86a3-33b78cea4a06.png)

#### 9.4.16，tail指令
tail 用于输出文件中尾部的内容，默认情况下 tail 指令显示文件的后 10 行内容。

+ 基本语法
1. tail 文件（功能描述：查看文件后10行的内容）
2. tail -n 5 文件（功能描述：查看文件后5行的内容，5可以是任意数字）
3. tail -f 文件（功能描述：实时追踪该文档的所有功能，经常使用）

<!-- 这是一张图片，ocr 内容为：[rootahadoophome]#ls heuto.txtinfo.txt animala.txtb.txt myc [root@hadoop1home]# -f tail mydate.txt 2018年03月18日星期日 实时的监控 2018年03月18日星期日 CST 23:07:37 mydate.txt 有没有变化, 如果有变 2018年03月18日星期日23:07:38CST 花.就会看到 2018年03月18日星期日23:07:38CST 23:07:40CST 2018年03月18日星期日 总用量52 1820:09animal 40963月 drwxr-xr-x.3,rootroot 1023.1A 55A_: -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625279045765-a7f333e0-0a7e-4c99-af04-2eea92205be8.png)

#### 9.4.17，ln指令
软链接也叫符号链接，类似于window中的快捷方式，主要存放了链接其他文件的路径

+ 基本语法

ln -s [原文件或目录] [软链接名]  （功能描述：给原文件创建一个软链接）

<!-- 这是一张图片，ocr 内容为：[root@hadoophome# [roothadoophome]#ls animaLa.txtb.txt b71.hal1o.txtinfo.txt n linkToRoot Ln-s /root .root@hadoophome# # home rootahadoop1 info.txt heltohello.txt txt b.txt C.xt txt nimaL .rootahadoopihome]#1s 软链接文件 原目录或文件 总用量52 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625279279826-c35cad3d-cbcb-4361-9891-f8c38922baed.png)

删除软连接 linkToRoot

<!-- 这是一张图片，ocr 内容为：1820:53ZW] wudang40963月 drwx ZWJ [rootahadoophome#rm-rflinTRoot/ 无法删除"让inkToRoot/.gvfs":设备或资源忙 rm:无 在册除软链接文件时,不要带 [rootahadoop1 home]# 否则提示,资源忙. home]#rm-rflinkToRoot [rootahadoop1 [rootahadoop1home]# [rootahadoophome]#ls -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625279288649-b1e71ca0-8275-4b7e-b839-a66d992fea11.png)

+ 细节说明

当我们使用pwd指令查看目录时，仍然看到的是软链接的所在目录

#### 9.4.18，history指令
查看已经执行过的历史命令，也可以执行历史指令

+ 基本语法

history （功能描述：查看已执行过的的历史命令）

+ 应用实例

显示所有的历史命令

<!-- 这是一张图片，ocr 内容为：179 ls 180 history Ihome]#history root@hadoop1 仅将文本发送到当前洗项卡 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625366654578-a3b13d47-90d5-4fd5-b0e0-c9bb814f28ed.png)

显示最近使用过的的10个指令

<!-- 这是一张图片，ocr 内容为：rootdhadoophomej#history10 1721s 173 cd 174 ls 175 ls-1 176 rm-rflinkToRoot/ rm-rflinkToRoot 177 ls 178 Ls-L 179 history 180 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625366682850-0e1bf725-e212-4f23-b439-12e80efdba20.png)

指令历史编号为5的指令

<!-- 这是一张图片，ocr 内容为：history10 181 执行编号为178的 rootahadooph Ihome]# 178 佰 helt txtc.xthello b.txt a.txt nimal [root@hadoopihome]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625366704360-c2f2b8f4-ba4b-4711-8350-0db3354ab611.png)

### 9.5，时间日期类
#### 9.5.1，date指令-显示当前日期
+ 基本语法

1)date   （功能描述：显示当前时间）

2)date  "+%Y" （功能描述：显示是当前年）

3)date  "+%m" （功能描述：显示是当前月）

4)date  "+%d" （功能描述：显示是当前是哪一天）

5)date  "+%Y-%m-%d  %H:%M:%S"  （功能描述：显示年月日时分秒）

+ 应用实例
    - 显示当前时间

<!-- 这是一张图片，ocr 内容为：[rootahadoop 1home]#date 星期日11:14:12CST 2018年11月11日 [rootahadoop1home]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625367357919-52146084-313f-4540-982e-7044844b953d.png)

    - 显示当前时间年月日

<!-- 这是一张图片，ocr 内容为：date"+Y--m-osd" [rootdhadoop1 home 2018-11-11 home]#date"+oYomd" rootahadoop1 1111 2018 [rootdhadoop1home]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625367383443-53b68802-c7b1-4123-8dea-17411b229457.png)

    - 显示当前时间年月日时分秒

<!-- 这是一张图片，ocr 内容为：date:无效的日期"%Y-%m-%d%H:%M:%S" [root@hadoop1l#date"+Y-%modH:M:s 2018-11-1111:22:U rootghadoop1~# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625367399874-26401bc2-aba6-4caa-a1bd-0a16202ae15a.png)

#### 9.5.2，date指令-设置日期
+ 基本语法

date -s 字符串时间

+ 应用实例

设置系统当前时间

<!-- 这是一张图片，ocr 内容为：2018-11-1111:22:05 [rootihadoopjdate2018-101011:22:22" 11:22:22CST 2018年10月10日星期三 [roothadoop1-#date 11:22:28CST 2018年10月10日星期三 root@hadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625367483437-1c744062-6e70-47e0-b1a7-55144aea3abc.png)

#### 9.5.3，cal指令
查看日历指令

+ 基本语法

cal [选项]    （功能描述：不加选项，显示本月日历）

+ 应用实例
    - 显示当前日历

<!-- 这是一张图片，ocr 内容为：10日星期三11:22:28CST 10月 2018年 rootghadoop1-#cal 十月2018 日一 二三四五六 123456 78910111213 14151617181920 21222324252627 28293031 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625367599590-6bc34598-6ad5-4303-a3d7-64c352d7b102.png)

    - 显示2020年日历

<!-- 这是一张图片，ocr 内容为：2020 root@hadoop1 cal 2020 一月 二月 三月 目 日一二三四五六 一二三四五六 日 三四五六 7 1234567 1234 234567 8 567 7891011 891011121314 15161718192021 15 12131415161718 91011121314 22232425262728 202122 19202122232425 161718192 293031 262728293031 23242526272829 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625367618314-e8fe58ad-2f41-4a64-8d45-d280b98bcfce.png)

### 9.6，搜索查找类
#### 9.6.1，find指令
find 指令将从指定目录向下递归地遍历其各个子目录，将满足条件的文件或者目录显示在终端。

+ 基本语法

find [搜索范围] [选项]

+ 选项说明

<!-- 这是一张图片，ocr 内容为：功能 选项 按照指定的文件冬查我槟式查我文件 -names查动方式 -USers用户名> 查我居于指定用户名所有文件 -size文伴大小> 按照指定的文伴大小查我文件, -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371165865-caa9dc1e-7fc0-42d2-87cf-51d8ddcfe702.png)

+ 应用实例
    - 按文件名：根据名称查找/home 目录下的 hello.txt 文件

<!-- 这是一张图片，ocr 内容为：namehel1o.txt /home ~J#find [rootchadoop1 /home/hello.txt 要查找的 [rootahadoop1~# 文件 按照名字 搜索的范围 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371229323-e7f5178c-b595-42ba-b78d-2eed6fd3b074.png)

    - 按拥有者：查找/opt 目录下，用户名称为 nobody 的文件

<!-- 这是一张图片，ocr 内容为：-usernobody [rootahadoop1~1#find/opt [rootahadoop1~]# rootdhadoop1~1# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371246030-d6d5f08d-eb8e-49a9-bd74-7ecc7de36c3b.png)

    - 查找整个 linux 系统下大于 20m 的文件（+n 大于 -n 小于 n 等于）

<!-- 这是一张图片，ocr 内容为：.rootahadoop1~1# find/-size+20M rootahadoop1 boot/initramfs-2. 2:0.32-042.e10.xo0.o4.img var/cache/yum/x8664/6/updates/5b9fee46107f23caad93a8 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371267551-0188a542-bb01-4e34-8461-081f3b045b10.png)

<!-- 这是一张图片，ocr 内容为：2010/usr/ .rootroot20Mm #Find/-size-20M rootahadoop1~ 仅将文本发送到当前选项卡 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371274633-0bd1b174-36b6-421c-9c69-8a853551e4dc.png)

<!-- 这是一张图片，ocr 内容为：2010/usr/share rootroot20M11月1 find/-size20M [rootahadoop1-1#fi find:"/proc/3340/task/3340/fd/5":没有那个文件或目 find:"/proc/3340/task/3340/fdinfo/5";没有那个文件 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371281235-b840e323-fe5b-41da-bbd3-c939fb4cc200.png)

<!-- 这是一张图片，ocr 内容为：rootahadoop-]#find -size +20480K ind:无效的-size类型"K" rootahadoop1-#find/size+480k boot/initramfs-2.0.32072.210.00. var/cache/yum/x866426/updates/5b9fee46107f2caad9 var/cache/yum/x8664/6/updates/f7462271d9ac78ced ar/cache/yim/x866476/base/57de5f5b01f944309bc9d -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371291996-becac4e2-bc7e-45b0-9e78-4bf4f693f68d.png)

    - 查询 / 目录下，所有 .txt 的文件

<!-- 这是一张图片，ocr 内容为：sT7tb/pythonz./SIte-packages/haRo-0.3.4-Py. sr/ib/python2.6/site-packages/Mako-0.3.4p2.6. sr/ib/python2.6/site-packages/argparse-1.2.1-py e-packages/argparse-1.2.-2 sr/lib/python2.6/site-pac 01.2.1-py2 sr/ib/python2 txt find ootahadoop1 -name 仅将文本发送到当前选项卡 ://192.168.184.129:22 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371313118-7cc8a6f8-72f9-4d19-80b2-c3e0e29d04a1.png)

#### 9.6.2，locate指令
locaate 指令可以快速定位文件路径。locate 指令利用事先建立的系统中所有文件名称及路径的

locate 数据库实现快速定位给定的文件。Locate 指令无需遍历整个文件系统，查询速度较快。为了保

证查询结果的准确度，管理员必须定期更新 locate 时刻。

+ 基本语法

locate 搜索文件

+ 特别说明

由于locate指令基于数据库进行查询，所以第一次运行前，必须使用updatedb创建locate数据库

+ 应用实例

使用 locate 指令快速定位 hello.txt 文件所在目录

<!-- 这是一张图片，ocr 内容为：]# [rootahadoop1 updatedb 创建1ocate数据库 # rootahadoop1 Locatehello.txt [rootahadoop1~#10 /home/hello.txt [rootahadoop1-# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625371880736-03f21650-bcc2-44dd-abe9-e612fa61f708.png)

#### 9.6.3，grep指令和管道符号  |
grep 过滤查找，管道符 |  ，表示将前一个命令的处理结果传输给后面的命令的处理

+ 基本语法

grep [选项] 查找内容  源文件

+ 常用选项

<!-- 这是一张图片，ocr 内容为：选项 功能 +显示匹配行及行号 -n 忽略字母大小写 i -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625375266671-92d3626c-80d8-48e9-9c07-dfa163ce4404.png)

+ 应用实例

在 hello.txt 文件中，查找 "yes" 所在行，并且显示行号

<!-- 这是一张图片，ocr 内容为：[rootahadoop1 #cathello.txt home nyes grep 区分大小写 :yes :yes 不区分大小写 [rootahadoopihome]#cathello.txt -niyes grep syes :yes 9:Yes rootahadoop1home]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625375302948-bffa4100-6683-412a-8b68-80d180c8bcb3.png)

### 9.7，压缩和解压类
#### 9.7.1，gzip/gunzip指令
gzip用于压缩文件，gunzip用于解压

+ 基本语法

gzip 文件（功能描述：压缩文件，只能将文件压缩为*.gz文件）

gunzip  文件.gz  （功能描述：解压缩文件命令）

+ 应用实例

<!-- 这是一张图片，ocr 内容为：rootahadoop1home heulohello.txtinfo.tx a2.txt animal al.txt home]# [rootahadoop gziphello.txt home]#ts [rootahadoop1 info a2.txt hellohelto.txt.gz al.txt animaL [rootahadoophome]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625376673783-e267d87b-3d1c-40b9-bd83-f2e9d6ceb4af.png)

<!-- 这是一张图片，ocr 内容为：o0tahadoop1 home home]# ootdhadoop1 gunziphello.txt.gz ootahadoop home]#ls txta2.txt my hello.txtinfo.txtmycal helto animal ootahadoophome]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625376678570-2d91a493-e3cd-4d83-ab86-e6fbc3556f0d.png)

+ 细节说明

当我们使用gzip对文件进行压缩后，不会保留原来的文件

#### 9.7.2，zip/unzip指令
+ 基本语法

zip  [选项] xxx.zip  将要压缩的内容（功能描述：压缩文件和目录的命令）

unzip  [选项] xxx.zip （功能描述：解压缩文件）

+ zip常用选项

-r：递归压缩，即压缩目录

+ unzip常用选项

-d<目录>：指定解压后文件的存放目录

+ 应用实例
    - 将 /home 下的 所有文件进行压缩成 mypackage.zip

<!-- 这是一张图片，ocr 内容为：home] rootahadoop1 ne]#zip-rmypackage.zip/home rootahadoop1home] adding:home/(sto adding:home/xf/(stored0o) adding:home/xfl.gnome2/(stored0) adding:home/xf/.moziuta/(stored0) -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625377000073-978bb9ac-b21e-457d-abf1-f5a261d0b635.png)

    - 将 mypackge.zip 解压到 /opt/tmp 目录下

<!-- 这是一张图片，ocr 内容为：DyCaL home rootahadoop1 unzip-d/opt/tmp/mypackage.z home rootahadoop Archive: mypackagelzip creating:/opt/tmp/home g:/opt/tmp/home/xf/ creating: -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625377030756-98dec492-d453-49b9-a711-65344ab19970.png)

#### 9.7.3，tar指令
tar指令是打包指令，最后打包后的文件是 .tar.gz的文件

+ 基本语法

tar [选项] xxx.tar.gz 打包的内容  （功能描述：打包目录，压缩后的文件格式为 .zip.gz）

+ 常用选项

<!-- 这是一张图片，ocr 内容为：功能 选项 产生.tar打包文件 5 显示详细信息 -v 指定压编后的文件名 f 打包可时压编 2 熙包.tar文伴 -x -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625377253110-8a3fb1c3-e101-4686-8e1f-b7227f634c44.png)

+ 应用实例
    - 压缩多个文件，将 /home/a1.txt 和 /home/a2.txt 压缩成 a.tar.gz

<!-- 这是一张图片，ocr 内容为：rootcdnadoopihome开 [rootahadoopihome]#ls hello.txt he1lo a2.txt al.txt mydatetxt mypackage. anima vvcal -zcvf al.txta2.txt a.tar.gz home]# tai rootahadoop1 对哪些文件打包 al.txt a2.txt 打包后的文件名 [rootahadoop1home]#ls heulohello.txt al.txta2.txt mydate.txt animal info.txt mycal gz [rootahadoop1home]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625377311675-5c5e4a45-0315-4939-97ce-c7e97947d827.png)

    - 将/home 的文件夹 压缩成 myhome.tar.gz

<!-- 这是一张图片，ocr 内容为：home/xm/.bashrc rootahadoophome#ls infc heuloheulo.txt 1.txta2.txtanimala.tar.qz roothadoophom 仅将文本发送到当前洗项卡 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625377326427-f8d4b766-c47c-4cdd-a314-fd953f2ae280.png)

    - 将 a.tar.gz 解压到当前目录

<!-- 这是一张图片，ocr 内容为：rootahadoop1home#rma2.txt [roothadoop1home#ls info.txt a.tar.gzheutohello.txt xtmycalmydate. animal rootahadoopihome]#ta tar-zxvfa.tar.gz a1.txt 日2.txt rootahadoophome#ls helLo heulo.txtinfo.txt a.tar.gz a2txt a1.txt animaL -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625377358306-d6d16cb8-5adf-40de-9747-3e42f489cc81.png)

    -  将 myhome.tar.gz 解压到 /opt/ 目录下

<!-- 这是一张图片，ocr 内容为：home]#ls ootdhadoop1 ho11o infotxt he11otxt txta2.txt mycal tar-zxvfmyhome.tar.gz-c/op oot@hadoopihome] 指定解压到的目录事先要 仅将文本发送到当前选项卡 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625377386104-b5e2e950-d8a7-4e38-a138-55b6dc7310b3.png)

指定解压到的那个目录，事先要存在才能成功，否则会报错。

## 十，组管理和权限管理
### 10.1，Linux组基本介绍
在Linux中的每个用户必须属于一个组，不能独立于组外。在Linux中的每个文件有所有者、所在组、其他组的概念

1) 所有者

2) 所在组

3) 其他组

4) 改变用户所在的组

<!-- 这是一张图片，ocr 内容为：Linux操作系统 用户家目录的概念 组1[rooti /home toot 文件 目录下有各个创建的 1.所有者 用户对于的家目录, 2.所在组 当用户登录时,会自 3.其它组 动的进入到自己的家 xm xm 目录. /home/xm xh 组3 /home/xh /home/zwj wudang zwj -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625379475113-634956da-1239-4fff-a01b-469ee3beaad6.png)

### 10.2，文件/目录  所有者
一般为文件的创建者，谁创建了该文件，就自然的成为该文件的所有者

#### 10.2.1，查看文件的所有者
1) 指令：ls -ahl

2) 应用实例：创建一个组 police,再创建一个用户 tom,将 tom 放在 police 组 ,然后使用 tom 来创

建一个文件 ok.txt，看看情况如何

<!-- 这是一张图片，ocr 内容为：[rootahadoop1home]# groupaddpolice [root@hadoop1homej#useraad-gpolicetom [rootahadoophome]# passwdtom 更改用户tom的密码 新的密码: 无效的密码:WAY过短 无效的密码:过于简单 童新输入新的密码: Swd:所有的身份验证令牌已经成功更新 passwd: [rootahadoophome]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625379656181-710bc548-b611-477d-a3da-79092c8513c0.png)

<!-- 这是一张图片，ocr 内容为：[tomahadoop1 ]$pwd /home/tom [tomdhadoop1-]$touchok.txt 这里就是显示ck.txt文件的所有 ls-aht [tomahadoop1~]$ 者是tom 总用量28k 1818:51 K3月 police drwx------. tom 4. 0K3月 1818:50 root root drwxr-xr-x. .bashlogout 185月 112016 polic tom 112016 bashprofile polile1765月 tom -rw-r--r--.1 1245月112016 .bashrc tom -rw-r--r--. 1 poice drwxr-xr-x.2tom solice4.0k11月122010 gnome2 21:07 moziita drwxr-xr-x.4tom.police4.0k3月1721:07 1818:51 ok.txt 3月 police tom -rw-r--r--. 1$ [tomchadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625379660844-6d6f2c5d-0445-4d4b-a07a-fad21e0eb8b4.png)

#### 10.2.2，修改文件所有者
+ 指令

chown  用户名  文件名

<!-- 这是一张图片，ocr 内容为：无效的用户: chown apple. [rootahadoop1home]# chowntomapple.txt [rootahadoop1home#ls 总用量56 1817:45al.txt 03月 ot -rw-r--r--.1root 1817:45 日3月 a2.txt 00t -rw-r--r--.1root 182018 3月 animal 4096 drwxr-xr-x.3 root roo 日3月 18:57 18 root apple.txt tom 1213月 18 18:10 a.tar.gz root o0t 日3月 1801:06hello root root 543月 1817:24heulo.txt root root 7443月 182018info.txt root root -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625379888257-65b2be99-637a-4bbc-9fb2-3135a177343c.png)

### 10.3，组的创建
#### 10.3.1，基本命令
group add 组名

#### 10.3.2，应用实例
<!-- 这是一张图片，ocr 内容为：rootahadoophome]# [roothadoophome]# monster groupadd rootahadoophome]#useradd-gon gmonsterfox [rootahadoophome#idfox id-505(fox)gid-506(monste)组-506(monst) rootahadoophome]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625382602215-d7215cce-f9a5-4709-bf02-9d0285c3ee7a.png)

### 10.4，文件/目录  所在组
当某个用户创建了一个文件后，默认这个文件的所在组就是该用户所在的组

#### 10.4.1，查看文件/目录所在组
+ 基本指令

ls –ahl

#### 10.4.2，修改文件所在的组
+ 基本指令

chgrp 组名  文件名

+ 使用实例

使用 root 用户创建文件 orange.txt ,看看当前这个文件属于哪个组，然后将这个文件所在组，修改

到 police 组

<!-- 这是一张图片，ocr 内容为：home. [rootahadoop1 chgrp orange.txt police [rootahadoop1home] 总用量56 18 03月 17:45 -rw-r--r--.1r al.txt root roo 18 17:45 日3月 a2.txt root 5t 18 40963月 3 animal 2018 xr-Xr-X. root ot 03月 1818:57 1 tom apple.txt 00t 1213月 18 a.tar.gz 18:10 00t root 03月 1801:06 root hel1o roo 543月 1817:24hello.txt root -rw-r--r--.1root 7443月 182018info.txt -rw-r--r--.lroot root 7853月 182018mycal 1 root root 10113月 1 182018mydate.txt root root 89923月 18:04mypackage.zp 18 1root root 1819:04orange.txt 1 03月 rootpolice 2 182018test 40963月 drwxr-xr-x. root root 2 1804:12tiger 40963月 root drwxr-xr-x. root 40963月 1804:45xf xf drwx. xf 50040963月 500 1804:08 drwx- XI 1816:39zwj wudang40963月 5 Zwj drwx- [rootdhadoophome]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625382768438-98ed996f-7698-4d3d-b347-ec2f1f4cfefc.png)

### 10.5，其他组
除文件的所有者和所在组的用户外，系统的其它用户都是文件的其它组

### 10.6，改变用户所在组
1) usermod –g 组名 用户名

2) usermod –d 目录名 用户名 （改变该用户登陆的初始目录）

<!-- 这是一张图片，ocr 内容为：[rootahadoop1 home]# homeJ#idtom [rootahadoop1 uid-504(tom) gid-505(police组-505(police 表示将tom修改到bandit组 homel#groupaddpandit [rootahadoop1 op1home]#chmod-gbandittom [rootahadoop1 chmod:无法访问"bandit":没有那个文件或目录 chmod:无法访问"tom":没有那个文件或目录 [root@hadoophome]#usermodandi [rootahadoophome]#u 1utom uid-504(tom)qid-507(bandi)组-507(bandi) rootahadoop1home# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625382874913-407d525d-e6e8-4939-a8a0-f34db546e8d4.png)

### 10.7，权限的基本介绍
ls -l 中显示的内容如下：

-rwxrw-r-- 1 root root 1213 Feb 2 09:39 abc

0-9 位说明

1)第 0 位确定文件类型(d, - , l , c , b)

2)第 1-3 位确定所有者（该文件的所有者）拥有该文件的权限。---User

3)第 4-6 位确定所属组（同用户组的）拥有该文件的权限，---Group

4)第 7-9 位确定其他用户拥有该文件的权限 ---Other

<!-- 这是一张图片，ocr 内容为：rootroot 182018info.txt 7443月 表示文件其它组的用户 7853月 -wr--r--lrootroot 182018mycal 的权限r-- -rwr--r天件最后的修改询 10113月 182010mydate.txt rwr--r--.1rootroot 1818:13yhome.trz 4796 5月 1818:04mypackage.zp 69923月 rw-r--r--.lrootroot 40963月 182018test drwxr-xr-x.2rootroo 如果是文件,表示 roo 40963月 1804:12tige安件大小 硬链接的数,如果 drwxr-xr-x. TSot root 1819:24tom如果是自只晶季智香交好 40963月 drwx- police om 40963月 1804:45xf 录4096 drwx xt 50040963月 1804:08xm drwx 500 1816:39zwi 40963月 5zwj drwx dang 普通文住,目录 文件的类型: home]$ [tomdhadoop tom 全:软链接:字符设备[盘,鼠标 ~]$ls [tomghadoop b:块文件,硬盘 表示文件所有者权限rw ok.txt [tomdhadoop1-$ls- 文件名 总用量4 63月 1819:24 ok.txt Lrw-ce-r tom potice 文件所在组的用户的权限 [tomchadoop1-1$ r--,只有读权限 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625390658219-111fc42b-f753-4d07-b7ec-b661b925f825.png)

### 10.8，rwx权限详解
#### 10.8.1，rwx作用到文件
+ [ r ]：代表可读(read)，可以读取，查看
+ [ w ]：代表可写(write)，可以修改，但是不代表可以删除，删除一个文件的前提条件是对该

文件所在的目录有写权限，才能删除该文件.

+ [ x ]：代表可执行权限(execute)，可以被执行

#### 10.8.2，rwx作用到目录
+  [ r ]：代表可读(read): 可以读取，ls 查看目录内容
+  [ w ]：代表可写(write): 可以修改,目录内创建+删除+重命名目录
+  [ x ]：代表可执行(execute):可以进入该目录

### 10.9，文件及目录权限实际案例
ls -l 中显示的内容如下：(记住)

-rwxrw-r-- 1 root root 1213 Feb 2 09:39 abc

+ 第一个字符代表文件类型：文件(-)，目录(d)，链接(l)，字符设备(c)，块文件(b)

其余字符每三个一组(rwx)，读(r) 写(w) 执行(x)

+ 第一组rwx：文件拥有者的权限十读、写和执行
+ 第二组rw-：与文件拥有者同一组的用户的权限是读、写但是不能执行
+ 第三组r--：不与文件拥有者同组的其他用户是读，不能写和执行

可用数字表示为：r=4, w=2, x=1 因此rwx=4+2+1=7

+ 1                文件：硬链接数    目录：子目录数
+ root            用户
+ root            组
+ 1213            文件大小(字节)，如果是文件夹，显示4096字节
+ Feb 2 09:39    最后修改时间
+ abc                文件名

### 10.10，修改权限-chmod
#### 10.10.1，基本说明
通过chmod指令，可以修改文件或者目录的权限

#### 10.10.2，第一种方式：+、-、=变更权限
u：所有者，g：所有组，o：其他人，a：所有人(u、g、o的总和)

1) chmod  u=rwx,g=rx,o=x  文件目录名

2) chmod o+w  文件目录名

3) chmod a-x  文件名录名

+ 案例演示
    - 给 abc 文件 的所有者读写执行的权限，给所在组读执行权限， 给其它组读执行权限。

<!-- 这是一张图片，ocr 内容为：[torghadoop1 chmodu-rwx.-x [tomghadoop1 ~1$ 总用量8 1820:41 -wxr-xr-x-Itompolice03月 abc -1tompolice83月 1820:32ok2.txt rw-r-- -rw-r--r--.1tompolice93月 20:33 18 ok.txt [tomdhadoop1-1$ -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625391899759-4036eeaa-6696-48c1-8ac7-d755ed710350.png)

    - 给 abc 文件的所有者除去执行的权限，增加组写的权限

    <!-- 这是一张图片，ocr 内容为：[tomdhadoop1~1$ chmodu-x,g+w abc [tomchadoop1-1$ 总用量8 -w-nwxr-x.1tompolice03月 1820:41abc 1820:32ok2.txt rw-r-r--.ltompolice83月 -rw-r--r--.1tompolice93月 1820:33ok.txt [tomchadoop1-1$ -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625391924438-6e3af487-dad5-45f2-b72f-1bc34d24944d.png)

    - 给 abc 文件的所有用户添加读的权限

<!-- 这是一张图片，ocr 内容为：[tomghadoop1 chmoda+rabc -]$15-1 [tomghadoop 总用量8 -rw-rwxr-x.1tompolice03月 1820:41abc 1820:32ok2.txt rw-r--r--.ltompolice83月 3月 1820:33ok.txt police -rw-r--r--.ltom [tomchadoop1 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625391931997-755ae865-53a2-467d-bf74-01260113789c.png)

#### 10.10.3，第二种方式：通过数字变更权限
规则：r=4 w=2 x=1 ,rwx=4+2+1=7

chmod u=rwx,g=rx,o=x 文件目录名

相当于 chmod 751 文件目录名

+ 案例演示

要求：将 /home/abc.txt 文件的权限修改成 rwxr-xr-x, 使用给数字的方式实现：

rwx = 4+2+1 = 7

r-x = 4+1=5

r-x = 4+1 =5

指令：chmod 755 /home/abc.txt

### 10.11，修改文件所有者-chown
#### 10.11.1，基本介绍
chown  newowner  file  （改变文件的所有者）

chown  newowner:newgroup  file   （改变用户的所有者和所有组）

-R  如果是目录，则使其下所有子文件或目录递归生效

#### 10.11.2，案例演示
+ 请将 /home/abc .txt 文件的所有者修改成 tom

<!-- 这是一张图片，ocr 内容为：[tomghadoop1-]$chowntomabc.x [tomdhadoop1-1$1s-2 总用量8 w-rwxr-x.ltompolice03月1820:41abc -rw-r--r--.1tompolice03月 1820:53abc.txt 1820:32ok2.txt -rw-r-r--.ltompolice83月 1820:33ok.txt -rw-r--r--.ltompolice93月 [tomdhadoop1-1$ -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625403736073-52c5aec5-65dc-434c-9eda-c2a470a9ec76.png)

+ 请将 /home/kkk 目录下所有的文件和目录的所有者都修改成 tom，首选我们应该使用 root 操作。

<!-- 这是一张图片，ocr 内容为：[rootahadoophome]#chown-Rtomkkk/ 将kkk目录下所有的文件 [rootahadoophome]#cdkkk/ 包括子自录和子目录下 [root@hadoop1kkk]#s- 的所有文件,递归的将文 总用量0 件,目录的所有者改成tom -rw-r--r-.ltomroot03月1820:55 a.txt -rw-r--r--.ltomroot03月 1820:55b.txt [rootahadoopkkk]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625403777202-0a028954-8078-4f7c-b23a-92893afb5f63.png)

### 10.12，修改文件所在组-chgrp
#### 10.12.1，基本介绍
chgrp  newgroup  file  （改变文件的所在组）

#### 10.12.2，案例
+ 请将 /home/abc .txt 文件的所在组修改成 bandit (土匪)

chgrp bandit /home/abc.txt

+ 请将 /home/kkk 目录下所有的文件和目录的所在组都修改成 bandit(土匪)

chgrp -R bandit /home/kkk

<!-- 这是一张图片，ocr 内容为：[root@hadoophome]#chgpi kkk/ [roothadoophome]#cdkkk [rootahadoop1kkk]#Ls- 总用量日 1820:55a.txt rw-r--r--.ltombandit03月 rw-rar-ltombandit03月 1820:55b.txt [roothadoopkkk]# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625404153993-d95e6c36-a815-4e68-946e-4858e2622b80.png)

## 十一，crond任务调度
### 11.1，原理示意图
<!-- 这是一张图片，ocr 内容为：tinux 定时的调度我们的脚本或 脚本/代码 者代码>机制 完成某个任务 crontab 定时调用 比如备份mysql数据 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625406090219-6a42c301-a585-41f9-91ef-81bf32924c50.png)

<!-- 这是一张图片，ocr 内容为：Linux mytask1.sh 定时的调度我们的脚本或 date>>/tmp/mydate 者代码->机制 crontab 定时调用 */1****ls-l/etc>> ltmp/to.txt 1.如果只是简单的任务,可以不用写脚本, 直接在crontab中加入任务即可. */1**** 2.对于比较复杂的任务,需要写脚本 /home/mytask1.sh (shell编程) -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625406104293-8f4f6c08-4520-4018-9753-5b540e363c7e.png)

### 11.2，概述
任务调度：是指系统在某个时间执行的特定的命令或程序。

任务调度分类：1.系统工作：有些重要的工作必须周而复始地执行。如病毒扫描等；2.个别用户工作：个别用户可能希望执行某些程序，比如对 mysql 数据库的备份

### 11.3，基本语法
#### 11.3.1，常用选项
<!-- 这是一张图片，ocr 内容为：缤莓crontab定时任务 查询crontab任务 刘除当前用户所有的crontab任务 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625406210798-f9538944-c303-41a2-b4d1-0ef68c8d9ad3.png)

### 11.4,快速入门
#### 11.4.1，任务的要求
设置任务调度文件：/etc/crontab

设置个人任务调度。执行 crontab –e 命令。

接着输入任务到调度文件

如：*/1 * * * * ls –l /etc/ > /tmp/to.txt

意思说每小时的每分钟执行 ls –l /etc/ > /tmp/to.txt 命令

#### 11.4.2，步骤
1) cron -e

2) */ 1 * * * * ls -l /etc >> /tmp/to.txt

3) 当保存退出后就程序。

4) 在每一分钟都会自动的调用 ls -l /etc >> /tmp/to.txt

#### 11.4.3，参数细节说明
<!-- 这是一张图片，ocr 内容为：5个占位符的说明 范围 含义 项目 第一个"* 一小时当中的第几分钟 0-59 一天当中的第几小时 第二个"么" 0-23 第三个"*" 一个月当中的第几天 1-31 一年当中的第几月 1-12 第四个 一周当中的星期几 第五个"* 0-7(0和7都代表星期日) -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625407414980-4d6925a6-f53a-4d55-8088-c4c6172b8ebd.png)

<!-- 这是一张图片，ocr 内容为：特殊符号的说明 特殊符号 合义 代表任何时间.比如第一个"*"就代表一小时中每分钟都执行一 次的意思. 代表不连续的时间.比如"08.12,16***命令",就代表在每天 的8点0分12点0分16点0分都执行一次命令 代表连续的时间范围.比如~05**1-6命令",代表在周一到周 六的凌晨5点0分执行命令 代表每隔多久执行一次.比如*/10 命令",代表每隔 */n 10分钟就执行一遍命令 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625407442865-67e082ef-bb49-4abc-a9ae-0b57714b9d55.png)

<!-- 这是一张图片，ocr 内容为：特定时间执行任务案例 时间 含义 4522***命令 在22点45分执行命令 每周1的17点0分执行命令 017**1命令 每月1号和15号的凌晨5点0分执行命令 051,15*命令 每周一到周五的凌晨4点40分执行命令 404**1-5命令 每天的凌晨4点,每隔10分钟执行一次命令 */104**命令 每月1号和15号,每周1的点0分都会行命令.注意:星期几和 001.15*1命令 几号最好不要同时出现,因为他们定义的都是天.非常容易让管 理员混乱. -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625407449287-8fd2c1ce-c8c3-4311-9637-0e6a26ed0a09.png)

### 11.5，crontab相关指令
 1) crontab -r：终止任务调度

 2) crontab -l：列出当前有哪些任务

 3) service crond restart  [重启任务调度]

## 十二， Linux 磁盘分区、挂载
### 12.1，分区基础知识
#### 12.1.1，分区的方式
1) mbr 分区:

1.最多支持四个主分区

2.系统只能安装在主分区

3.扩展分区要占一个主分区

4.MBR 最大只支持 2TB，但拥有最好的兼容性

2) gtp 分区:

1.支持无限多个主分区（但操作系统可能限制，比如 windows 下最多 128 个分区）

2.最大支持 18EB 的大容量（1EB=1024 PB，1PB=1024 TB ）

3.windows7 64 位以后支持 gtp

#### 12.1.2，windows下的磁盘分区
<!-- 这是一张图片，ocr 内容为：逻辑分区 逻辑分区 逻辑分区 主分区 Logical Logical Logical Primary partition 扩展分区(extendedpartition) Disk E湾0 热 S3A9775D002(C) 新加花(茵 (DA 298.09GB 80.00GBNTFS 100.00GBNTFS 104.92GBNTFS 146GB 联机 状态良好隧珊运动留) 状态良好医瑞运动品) 状态良好(自动页蓝文件,故弹 妖态黄宾活乳恢 凌带名 茅量分区 未分配 主分区 可用空司 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625986913603-c6fdbc41-65b9-4dd4-bb1a-8cb92648deac.png)

### 12.2，Linux分区
#### 12.2.1，原理介绍
1)Linux 来说无论有几个分区，分给哪一目录使用，它归根结底就只有一个根目录，一个独立且唯一的文件结构 , Linux 中每个分区都是用来组成整个文件系统的一部分。

2)Linux 采用了一种叫“载入”的处理方法，它的整个文件系统中包含了一整套的文件和目录，且将一个分区和一个目录联系起来。这时要载入的一个分区将使它的存储空间在一个目录下获得。

3)示意图

<!-- 这是一张图片，ocr 内容为：Linux分区的原理示意图 磁盘(硬盘) Linux的文件系统 mount挂载 卸载umount 分区1 分区2 boot mnt...... -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625987613069-4dc61a39-7d47-4fc5-ac33-c3fff1492b1d.png)

#### 12.2.2，硬盘说明
1)Linux 硬盘分 IDE 硬盘和 SCSI 硬盘，目前基本上是 SCSI 硬盘

2)对于 IDE 硬盘，驱动器标识符为“hdx~”,其中“hd”表明分区所在设备的类型，这里是指 IDE 硬盘了。“x”为盘号（a 为基本盘，b 为基本从属盘，c 为辅助主盘，d 为辅助从属盘）,“~”代表分区，前四个分区用数字 1 到 4 表示，它们是主分区或扩展分区，从 5 开始就是逻辑分区。例，hda3 表示为第一个 IDE 硬盘上的第三个主分区或扩展分区,hdb2 表示为第二个 IDE 硬盘上的第二个主分区或扩展分区。

3)对于 SCSI 硬盘则标识为“sdx~”，SCSI 硬盘是用“sd”来表示分区所在设备的类型的，其余则和 IDE 硬盘的表示方法一样。

#### 12.2.3，使用lsblk指令查看当前系统的分区情况    
<!-- 这是一张图片，ocr 内容为：isblk-f [rootghadoop1桌面] 查看系统的分区和挂载的情况 FSTYPELABELUUID MOUNTPOINT NAME sro 5da biece1f6-9547-4352-b6f5-a36486d09853 H5da1 ext4 boot 3320095d1416-43f9-a9c5-a3758880e4d3 SW/AP] sda2 Swap ext4 278ce4a9406c-4b4d-9d97-cf480e0d218 5da3 桌面]# rootenadoop1 挂载点 唯一标识分区的40位不 分区类型 分区情况 重复的字符串 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625987854988-240d1d8a-c207-43a8-bcf1-8e616a27f3b5.png)

<!-- 这是一张图片，ocr 内容为：[root@hadoop1 MAKMIN TYPEMOUNTPOINT SIZE NAME 11:0 1024M sro rom odisk 20G 8:0 sda 200M Hsda1 0 8:1 part/boot opart[SAP] Fsda2 2G 8:2 O sda3 opart 8:3 17.8G [rootahadoop1桌面# -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625987860052-5c2543ba-9741-4241-bd6e-6c7bd7fe4a0d.png)

### 12.3，挂载的经典案例
需求是给我们的 Linux 系统增加一个新的硬盘，并且挂载到/home/newdisk

<!-- 这是一张图片，ocr 内容为：Linux分区的原理示意图 磁盘(硬盘) Linux的文件系统 mount挂载 卸载umount sda1 sda2 mnt boot home sda3 newdisk 绝加 块硬盘2G sdbi 在Linux中对硬盘的各 个分区是如何标识的? -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625988699647-ee8ede04-b93b-4bc5-9607-35a576ef8892.png)

#### 12.3.1，如何增加一块硬盘
1. 虚拟机增加硬盘
2. 分区：fdisk  /dev/sdb
3. 格式化：mkfs  -t  ext4  /dev/sdb1
4. 挂载：先创建一个 /home/newdisk，挂载 mount  /dev/sdb1  /home/newdisk
5. 设置可以自动挂载（永久挂载，当你重启系统，仍然可以挂载）

vim /etc/fstab

/dev/sdb1 /home/newdisk ext4 defaults 0 0

### 12.4，操作步骤
#### 12.4.1，虚拟机增加硬盘步骤1
在【虚拟机】菜单中，选择【设置】，然后设备列表里添加硬盘，然后一路【下一步】，中间只有选择磁盘大小的地方需要修改，至到完成。然后重启系统（才能识别）！

<!-- 这是一张图片，ocr 内容为：添加硬件向导 2GB 内存 处理器 2 硬件类型 20GB 硬盘(SCs1) 您要安装哪类硬件? CD/DVD(IDE) 正在使用文件E:ltod 网络适配器 NAT USB控制器 存在 解释 硬件类型: 自动检测 声卡 添加硬盘 硬盘 显示器 自动检测 D/DVD驱动器 软盘驱动器 网络适配器 USB控制器 声卡 并行端口 串行端口 打印机 通用SCSI设备 下一步(?) 上一步(B) 移除(?) 添加(A).. -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625989072238-acd64a93-bcbf-4a8c-aafb-d15b4855ad4c.png)

#### 12.4.2，虚拟机增加硬盘步骤2
分区命令 fdisk /dev/sdb

开始对/sdb 分区

•m 显示命令列表

•p 显示磁盘分区 同 fdisk –l

•n 新增分区

•d 删除分区

•w 写入并退出

说明： 开始分区后输入 n，新增分区，然后选择 p ，分区类型为主分区。两次回车默认剩余全部空间。最后输入 w 写入分区并退出，若不保存退出输入 q。

<!-- 这是一张图片，ocr 内容为：Command(mforhelp):n Commandaction extended prinarypartition(1-4) Setectedpartition4 Firstcylinder(2233.260.dul3)车,默认全部剩余空间 Usingdefaultvalue2233 同上 Lastcylindertcylindersor+sizekM( Usingdefaultvalue2610 -->
![](https://cdn.nlark.com/yuque/0/2021/png/21768601/1625989233481-1004fa4e-1373-495a-a096-f9228fcb63e8.png)
