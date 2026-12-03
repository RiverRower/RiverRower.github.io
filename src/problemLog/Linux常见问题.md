---
title: Linux 常见问题
icon: codicon:terminal-linux
category:
  - 线上问题记录
---

## Ubuntu
### 一，Linux获取root权限
[ubuntu](http://www.javaxxz.com/thread-365251-1-1.html)安装好后，[root](http://www.javaxxz.com/thread-346489-1-1.html)初始[密码](http://www.javaxxz.com/thread-287552-1-1.html)（默认密码）不知道，需要设置。

1、先用安装时候的用户登录进入系统

2、输入：sudo passwd  按回车

3、输入新密码，重复输入密码，最后提示passwd：password updated sucessfully

此时已完成root密码的设置

4、输入：su root

切换用户到root试试.......

> **注意**

**默认root不允许远程登录**

**个人需要远程登录需要设置：**

1. **编辑配置文件**：

   sudo vim /etc/ssh/sshd_config

![](https://cdn.nlark.com/yuque/0/2023/webp/21768601/1693497281208-e7e638c6-d487-4b31-890b-3f81fc4130eb.webp)

将PermitRootLogin prohibit-password更改为：PermitRootLogin yes  
如果“PermitRootLogin prohibit-password”被注释，则取消注释并更改为PermitRootLogin yes

2. **重启ssh服务**：

   sudo systemctl restart sshd
3. **再次用root 用户 进行远程登录，即可成功**

### 二，ubuntu12.04连接winscp服务器时出现了：拒绝了SFTP连接，但它监听FTP连接。 想要用FTP协议来代替SFTP吗？最好是用加密的
出现这种情况的原因是未安装sshd.

 先安装"sudo apt-get install yum"

输入 "sudo apt-get install openssh-server"   然后输入 "y"

输入"sudo ps -e |grep ssh"-->回车-->有sshd,说明ssh服务已经启动

如果没有启动，输入"sudo service ssh start"-->回车-->ssh服务就会启动。

### 三，Ubuntu安装rpm
![](https://cdn.nlark.com/yuque/0/2023/png/21768601/1693529218096-966823f3-e0f1-43bb-988c-71ea4aae20de.png)

```bash
apt-get install rpm
```

### 四，Ubuntu系统下安装rpm安装包
[Ubuntu](https://so.csdn.net/so/search?q=Ubuntu&spm=1001.2101.3001.7020)的软件包格式为deb  
而RPM格式的包归属于红帽子Red Hat  
在这直接使用命令是安装不了的  
需要通过一个桥梁进行转换

**方法**

将其rpm的格式包转换为deb的格式包**，**具体转换通过alien进行转换

1. alien安装包默认是没有安装的

```bash
sudo apt-get install alien 
```

![](https://cdn.nlark.com/yuque/0/2023/png/21768601/1693531471684-1324a0d9-3f8e-4b9a-b3a8-64d9c6189a90.png)

2. 通过这个命令将其转换

```bash
sudo alien xxxx.rpm
```

![](https://cdn.nlark.com/yuque/0/2023/png/21768601/1693531512440-1c3d46c6-162a-4a7b-a382-1af8a3bfe194.png)

之后会出现deb的文件

![](https://cdn.nlark.com/yuque/0/2023/png/21768601/1693531546803-157f4377-4cd7-42d1-923d-1313ba994210.png)

3. 安装

```bash
sudo dpkg -i xxxx.deb
```

4. 查看

dpkg -l 查看当前系统中已经安装的软件包的信息



[https://www.cnblogs.com/the-tops/p/7600985.html](https://www.cnblogs.com/the-tops/p/7600985.html)

### 五，mysqld --initialize执行报错![](https://cdn.nlark.com/yuque/0/2023/png/21768601/1693533294156-4b088c97-712c-4e26-bab2-25f7c51cb37f.png)
没有装libaio.so.1，使用如下命令进行解决

```bash
yum -y install libaio* libaio-dev*    #centos
apt-get -y install libaio* libaio-dev*   #ubuntu
```

### 六，Mysql启动报错
![](https://cdn.nlark.com/yuque/0/2023/png/21768601/1693536797369-41c67369-199b-4487-86b9-d78a566952df.png)

```bash
chmod -R 777 /usr/local/mysql/data/ 
```

### 七，空间不足时，图形界面操作
[https://blog.csdn.net/weixin_44886002/article/details/112061001](https://blog.csdn.net/weixin_44886002/article/details/112061001)

## Centos 7
### 一，MySql安装流程
[https://blog.csdn.net/qq_32702685/article/details/122578635](https://blog.csdn.net/qq_32702685/article/details/122578635)

### 二，CentOS7上安装MYSQL报错，/USR/BIN/PERL IS NEEDED BY MYSQL-SERVER.RPM
```bash
yum install -y perl-Module-Install.noarch
```

### 三，报错：net-tools is needed by mysql-community-server-5.7.21-1.el7.x86_64
```bash
yum -y install net-tools
```

### 四，防火墙问题
[https://www.jianshu.com/p/00889c9348ab](https://www.jianshu.com/p/00889c9348ab)

### 五，linux命令
[https://blog.csdn.net/qq_23329167/article/details/83856430](https://blog.csdn.net/qq_23329167/article/details/83856430)



查看命令

IP address

yum list | grep vim

### 六，vim 安装
[https://www.mryunwei.com/302731.html](https://www.mryunwei.com/302731.html)



yum list | grep vim

vim --versiom

### 七，问题：Failed to configure a DataSource: 'url' attribute is not specified and no em
[https://blog.csdn.net/yetaodiao/article/details/126562162](https://blog.csdn.net/yetaodiao/article/details/126562162)


### 八，解决报错：“Couldn‘t find a valid ICU package installed on the system. Set the configuration flag System.”
Linux上运行一些程序时回报Couldn’t find a valid ICU package installed on the system. 错。

解决方法是：

```bash
yum install libicu
```



一般就可以了。

如果还不行，再安装：

```bash
yum -y install libicu-devel
yum install libunwind
```



cat /var/log/messages

journalctl -u CloudTestingServer

 ps -ef | grep xtest 查看服务

### 九，[journalctl 日志查看方](https://www.cnblogs.com/leigepython/p/10302056.html)
### 十，Linux扩容流程
[https://blog.csdn.net/feilong_86/article/details/110448677](https://blog.csdn.net/feilong_86/article/details/110448677)
