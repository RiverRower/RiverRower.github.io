---
title: 单例模式
icon: carbon:locked
category:
  - 设计模式
  - DesignMode
---

## 饿汉式单例模式
### 一、代码功能概述

#### 核心目标
实现**单例模式（饿汉式）**，确保类在全局范围内**仅有一个实例**，并提供统一的公共访问点获取该实例。

#### 设计特点
- **类加载即初始化**：实例在类加载时创建，无需延迟加载。
- **线程安全**：由 JVM 类加载机制保证线程安全，无需额外同步代码。

### 二、完整代码实现
```java
public class EHanSingleton {  
    // 私有静态实例，类加载时立即初始化  
    private static EHanSingleton instance = new EHanSingleton();  

    // 私有构造方法，禁止外部创建实例  
    private EHanSingleton() {  
    }  

    // 公共静态方法，提供全局访问点  
    public static EHanSingleton getInstance() {  
        return instance;  
    }  
}  
```

### 三、代码核心组成解析
#### 1. 私有静态实例`instance`

```java
private static EHanSingleton instance = new EHanSingleton();  
```
##### 关键细节
- **修饰符作用**：
    - `private`：限制实例仅在类内部访问，防止外部通过`类名.instance`直接获取或修改实例。
    - `static`：使实例属于类而非类的对象，可通过类名（`EHanSingleton`）直接访问，无需实例化类。
- **初始化时机**：
    - 在**类加载阶段**由 JVM 自动创建实例，属于 “饿汉式” 单例的核心特征（“饿” 即提前初始化）。
    - 类加载过程是线程安全的（JVM 保证每个类加载器在加载类时同步执行），因此实例仅会被创建一次。

#### 2. 私有构造方法
```java
private EHanSingleton() {  
}  
```
##### 设计目的
- **禁止外部实例化**：通过将构造方法设为`private`，阻止外部使用`new EHanSingleton()`创建对象，确保实例只能由类内部的静态变量`instance`持有。
- **防御反射攻击（需扩展）**：若允许反射调用私有构造方法，可通过在构造方法中添加校验逻辑（如检查实例是否已存在）增强安全性（当前代码未处理，属于基础实现）。

#### 3. 公共静态获取方法`getInstance()`

```java
public static EHanSingleton getInstance() {  
    return instance;  
}  
```

##### 方法特性
- **全局访问入口**：外部通过`EHanSingleton.getInstance()`唯一途径获取实例，保证访问的一致性。
- **无锁实现**：由于实例在类加载时已创建，方法内部无需加锁（如`synchronized`），调用效率高。

### 四、线程安全性分析
#### 为什么天生线程安全？
1. **类加载机制保障**：
    - JVM 规范规定，类加载过程（包括初始化静态变量）由类加载器同步执行，确保多线程环境下实例仅被创建一次。
    - 无需像 “懒汉式” 单例那样通过`synchronized`或`volatile`处理并发问题。
### 五、使用示例
#### 代码验证实例唯一性

```java
public class Main {  
    public static void main(String[] args) {  
        // 两次获取实例  
        EHanSingleton singleton1 = EHanSingleton.getInstance();  
        EHanSingleton singleton2 = EHanSingleton.getInstance();  

        // 验证是否为同一个实例（地址相同）  
        System.out.println("singleton1 == singleton2: " + (singleton1 == singleton2));  
    }  
}  
```

#### 输出结果

```plaintext
singleton1 == singleton2: true  
```
**结论**：两次获取的实例为同一个对象，证明单例模式生效。

### 六、优缺点对比

|**优点**|**缺点**|
|---|---|
|1. 实现简单，无需处理多线程同步问题。  <br>2. 类加载时初始化，避免延迟加载导致的空指针风险。  <br>3. 调用效率高（获取实例无任何额外逻辑）。|1. 资源浪费：无论是否使用实例，类加载时都会创建，可能占用不必要的内存（若实例初始化成本高且很少使用）。  <br>2. 不支持懒加载（Lazy Loading）。|

### 七、适用场景

#### 推荐场景

1. **轻量工具类**：如日志工具、配置读取类（实例占用资源小，提前初始化无负担）。
2. **需严格线程安全**：对线程安全要求高，且不想引入复杂同步机制的场景。
3. **实例必须提前创建**：如依赖其他类加载时初始化的资源，需保证实例在类加载阶段就绪。

#### 不适用场景

- **实例化成本高且使用频率低**：如数据库连接池（建议使用懒汉式或更复杂的单例模式，如双重检查锁）。
- **需要支持延迟初始化**：希望仅在使用时创建实例以优化性能。

### 八、扩展与优化（可选）

#### 1. 防御反射攻击

```java
private EHanSingleton() {  
    if (instance != null) {  
        throw new RuntimeException("单例已存在，禁止通过反射创建实例！");  
    }  
}  
```
#### 2. 序列化安全（若需序列化）

java

```java
public class EHanSingleton implements Serializable {  
    private static final long serialVersionUID = 1L;  

    // 防止反序列化时创建新实例  
    protected Object readResolve() {  
        return instance;  
    }  
}  
```
通过以上设计，饿汉式单例模式以最简单的方式实现了线程安全的单例，适用于对初始化时机和实现复杂度要求较高的场景。

## 懒汉式单例模式
### 一、代码功能概述

#### 核心目标
实现**单例模式（懒汉式）**，确保类在全局范围内**仅有一个实例**，并通过**延迟初始化**（Lazy Initialization）优化资源占用。
#### 设计特点
- **延迟创建实例**：实例在第一次调用`getInstance()`时创建，而非类加载阶段。
- **基础实现简单**：但存在线程安全问题（多线程环境下可能创建多个实例）。

### 二、完整代码实现

```java
public class LanHanSingleton {  
    // 私有静态实例（未初始化）  
    private static LanHanSingleton instance;  

    // 私有构造方法，禁止外部创建实例  
    private LanHanSingleton() {  
    }  

    // 公共静态方法，首次调用时创建实例  
    public static LanHanSingleton getInstance() {  
        if (instance == null) {  // 检查实例是否为空  
            instance = new LanHanSingleton();  // 为空则创建实例  
        }  
        return instance;  
    }  
}  
```

### 三、代码核心组成解析
#### 1. 私有静态实例`instance`

```java
private static LanHanSingleton instance;  
```

##### 关键细节
- **修饰符作用**：
    - `private`：限制实例仅在类内部访问，防止外部直接修改。
    - `static`：使实例属于类而非对象，通过类名直接调用（如`LanHanSingleton.instance`）。
- **初始化时机**：
    - 初始值为`null`，实例在**首次调用`getInstance()`时**动态创建（“懒汉式” 的 “懒” 体现在 “延迟初始化”）。

#### 2. 私有构造方法

```java
private LanHanSingleton() {  
}  
```

##### 设计目的
- **禁止外部实例化**：通过`private`修饰构造方法，阻止外部使用`new LanHanSingleton()`创建对象，确保实例只能由类内部的`getInstance()`方法创建。

#### 3. 公共静态获取方法`getInstance()`

```java
public static LanHanSingleton getInstance() {  
    if (instance == null) {  
        instance = new LanHanSingleton();  
    }  
    return instance;  
}  
```

##### 方法逻辑
- **检查实例是否存在**：通过`if (instance == null)`判断实例是否已创建。
- **延迟创建实例**：若未创建（`instance == null`），则调用构造方法创建实例。
- **返回实例**：无论是否新建，最终返回唯一实例。

### 四、线程安全性分析（核心问题）

#### 基础懒汉式的线程不安全性

在**多线程环境**下，多个线程可能同时执行`getInstance()`方法，导致以下问题：

##### 示例场景
假设线程 A 和线程 B 同时调用`getInstance()`：
1. 线程 A 执行`if (instance == null)`，此时`instance`为`null`，进入条件分支。
2. 线程 B 同时执行`if (instance == null)`，此时`instance`仍为`null`（线程 A 尚未完成实例创建），也进入条件分支。
3. 线程 A 和线程 B 各自调用`new LanHanSingleton()`，最终创建**两个不同的实例**，违反单例模式的唯一性要求。

#### 验证线程不安全的代码示例

```java
public class ThreadTest {  
    public static void main(String[] args) {  
        // 创建 10 个线程并发获取实例  
        for (int i = 0; i < 10; i++) {  
            new Thread(() -> {  
                LanHanSingleton singleton = LanHanSingleton.getInstance();  
                System.out.println("实例地址: " + singleton.hashCode());  
            }).start();  
        }  
    }  
}  
```

##### 可能的输出结果（多线程下地址不同）

```plaintext
实例地址: 1550089733  
实例地址: 1550089733  
实例地址: 1846274136  // 不同地址，说明创建了多个实例  
实例地址: 1550089733  
...  
```

### 五、优化方案（解决线程安全）

#### 方案 1：同步方法（`synchronized`）

通过`synchronized`修饰`getInstance()`方法，确保多线程下仅一个线程能执行实例创建逻辑。

```java
public class LanHanSingleton {  
    private static LanHanSingleton instance;  

    private LanHanSingleton() {  
    }  

    // 同步方法，保证线程安全  
    public static synchronized LanHanSingleton getInstance() {  
        if (instance == null) {  
            instance = new LanHanSingleton();  
        }  
        return instance;  
    }  
}  
```

##### 优点与缺点

- **优点**：实现简单，确保线程安全。
- **缺点**：每次调用`getInstance()`都需加锁，性能开销大（即使实例已创建）。

#### 方案 2：双重检查锁定（Double-Checked Locking）

通过**两次空值检查 +`volatile`修饰符**，在保证线程安全的同时减少锁竞争。

```java
public class LanHanSingleton {  
    // volatile 确保多线程下变量可见性（禁止指令重排）  
    private static volatile LanHanSingleton instance;  

    private LanHanSingleton() {  
    }  

    public static LanHanSingleton getInstance() {  
        // 第一次检查：避免不必要的锁竞争  
        if (instance == null) {  
            // 同步代码块（仅在实例未创建时加锁）  
            synchronized (LanHanSingleton.class) {  
                // 第二次检查：防止多线程同时通过第一次检查后重复创建  
                if (instance == null) {  
                    instance = new LanHanSingleton();  
                }  
            }  
        }  
        return instance;  
    }  
}  
```

##### 关键细节

- `volatile`：保证`instance`变量在多线程下的可见性，并禁止 JVM 指令重排（避免`instance`未完全初始化时被其他线程使用）。
- **两次检查**：第一次检查避免已创建实例时的锁竞争；第二次检查防止多线程同时通过第一次检查后重复创建。

### 六、优缺点对比（基础懒汉式）

|**优点**|**缺点**|
|---|---|
|1. 延迟初始化：仅在需要时创建实例，节省资源（适合实例化成本高且使用频率低的场景）。  <br>2. 实现简单（基础版无需额外同步代码）。|1. 线程不安全（多线程环境下可能创建多个实例）。  <br>2. 需额外优化（如同步方法或双重检查锁），增加代码复杂度。|

### 七、适用场景
#### 推荐场景
1. **实例化成本高**：如数据库连接池、大对象（延迟创建可避免程序启动时内存占用过高）。
2. **使用频率低**：实例可能长期不被使用，延迟初始化可节省资源。
3. **需懒加载**：希望实例仅在首次使用时创建（如某些按需加载的配置类）。

### 八、总结

懒汉式单例模式通过**延迟初始化**优化了资源占用，但基础实现存在线程安全问题。实际开发中需根据场景选择优化方案：
- 对性能要求不高时，使用**同步方法**（简单但性能差）。
- 对性能要求高时，使用**双重检查锁定**（推荐，兼顾线程安全与性能）。

## 双重检查锁单例模式
### 一、代码功能概述
#### 核心目标

实现**线程安全且高性能的懒汉式单例模式**，确保类在全局范围内仅有一个实例，同时通过**延迟初始化**（Lazy Initialization）优化资源占用，并解决基础懒汉式单例的线程安全与性能问题。

### 二、完整代码实现

```java
public class DoubleCheckSingleton {  
    /**  
     * volatile 关键字作用：  
     * 1. 保证可见性：确保所有线程都能看到 instance 的最新值  
     * 2. 禁止指令重排：防止 JVM 对 new 操作的指令重排序，避免其他线程获取到未初始化完成的对象  
     */  
    private volatile static DoubleCheckSingleton instance;  

    // 私有构造方法，禁止外部创建实例  
    private DoubleCheckSingleton() {  
    }  

    public static DoubleCheckSingleton getInstance() {  
        if (instance == null) {  // 第一次检查：避免不必要的加锁，提升性能  
            synchronized (DoubleCheckSingleton.class) {  // 同步块：保证线程安全  
                if (instance == null) {  // 第二次检查：防止多线程重复创建实例  
                    instance = new DoubleCheckSingleton();  
                }  
            }  
        }  
        return instance;  
    }  
}  
```

### 三、代码核心组成解析

#### 1. 私有静态实例`instance`（带`volatile`修饰）

```java
private volatile static DoubleCheckSingleton instance;  
```

##### 关键细节

- **`volatile`的作用**：
    - **可见性**：多线程环境下，当一个线程修改了`instance`的值，其他线程能立即看到最新值（避免因缓存导致的脏读）。
    - **禁止指令重排**：`new DoubleCheckSingleton()`操作并非原子性，JVM 可能优化为 “分配内存→赋值引用→初始化对象”。若指令重排导致 “赋值引用” 先于 “初始化对象” 完成，其他线程可能获取到**未完全初始化的实例**（`volatile`禁止此类重排）。

#### 2. 私有构造方法

```java
private DoubleCheckSingleton() {  
}  
```

##### 设计目的

- 禁止外部通过`new`关键字创建实例，确保实例仅能通过`getInstance()`方法获取。

#### 3. 公共静态获取方法`getInstance()`

```java
public static DoubleCheckSingleton getInstance() {  
    if (instance == null) {  // 第一次检查  
        synchronized (DoubleCheckSingleton.class) {  // 同步块加锁  
            if (instance == null) {  // 第二次检查  
                instance = new DoubleCheckSingleton();  
            }  
        }  
    }  
    return instance;  
}  
```

##### 方法逻辑拆解

|步骤|作用|
|---|---|
|**第一次空检查**|若实例已存在（`instance != null`），直接返回，避免进入同步块，提升性能。|
|**同步块加锁**|使用类对象`DoubleCheckSingleton.class`作为锁，确保同一时间仅一个线程进入临界区。|
|**第二次空检查**|防止多线程同时通过第一次检查后，重复创建实例（例如：线程 A 和 B 同时通过第一次检查，线程 A 加锁创建实例后，线程 B 进入同步块时需再次检查`instance`是否为空）。|

### 四、线程安全性与性能分析

#### 为什么能保证线程安全？

1. **同步块的互斥性**：`synchronized`保证同一时间仅一个线程能执行同步块内的代码，避免多线程并发创建实例。
2. **双重空检查的必要性**：
    - 第一次检查：减少不必要的锁竞争（实例已存在时直接返回）。
    - 第二次检查：防止多线程同时通过第一次检查后，重复创建实例（例如：线程 A 和 B 同时判断`instance == null`，线程 A 加锁创建实例后，线程 B 进入同步块时需再次检查，此时`instance`已非空，避免重复创建）。
3. **`volatile`的关键作用**：禁止`instance = new DoubleCheckSingleton()`的指令重排，确保其他线程获取到的是**完全初始化的实例**。

#### 性能优势

对比其他线程安全的单例实现（如同步方法）：

|实现方式|线程安全性|性能（获取实例）|适用场景|
|---|---|---|---|
|饿汉式|安全|高（无锁）|实例需提前创建|
|基础懒汉式|不安全|高（无锁）|单线程环境|
|同步方法懒汉式|安全|低（每次加锁）|对性能要求不高的场景|
|双重检查锁定懒汉式|安全|高（仅首次加锁）|多线程且性能敏感的场景|

### 五、关键设计点验证

#### 验证 1：多线程下实例唯一性

```java
public class ThreadTest {  
    public static void main(String[] args) {  
        // 创建 10 个线程并发获取实例  
        for (int i = 0; i < 10; i++) {  
            new Thread(() -> {  
                DoubleCheckSingleton singleton = DoubleCheckSingleton.getInstance();  
                System.out.println("实例地址: " + singleton.hashCode());  
            }).start();  
        }  
    }  
}  
```

##### 输出结果（多线程下地址相同）

```plaintext
实例地址: 1550089733  
实例地址: 1550089733  
实例地址: 1550089733  
...  
```

**结论**：多线程环境下，所有线程获取到的实例地址相同，证明单例模式生效。

#### 验证 2：`volatile`的必要性（无`volatile`可能的问题）

假设`instance`未被`volatile`修饰，JVM 可能对`instance = new DoubleCheckSingleton()`指令重排：
1. 分配内存空间。
2. 将`instance`引用指向该内存（此时`instance`非空，但对象未初始化）。
3. 初始化对象。
   若线程 A 执行到步骤 2 时被中断，线程 B 进入`getInstance()`方法，此时`instance`非空（步骤 2 已赋值），但对象未初始化完成，线程 B 获取到**不完整的实例**，导致逻辑错误。

### 六、优缺点对比

|**优点**|**缺点**|
|---|---|
|1. 线程安全：通过双重检查 +`volatile`确保多线程下实例唯一。  <br>2. 性能高效：仅首次创建实例时加锁，后续调用无锁竞争。  <br>3. 延迟初始化：节省资源（实例仅在首次使用时创建）。|1. 实现复杂度较高：需理解`volatile`和双重检查逻辑。  <br>2. 反射攻击风险：可通过反射调用私有构造方法（需额外防御）。|

### 七、适用场景

#### 推荐场景

1. **资源密集型实例**：如数据库连接池、大型配置对象（延迟初始化避免程序启动时内存占用过高）。
2. **多线程高并发**：需要保证线程安全，且对性能敏感的场景（如高并发的 Web 服务器）。
3. **实例化成本高**：实例创建需耗时操作（如读取文件、网络请求），延迟初始化可优化启动速度。

### 八、扩展与防御（可选）

#### 防御反射攻击

通过在构造方法中添加校验，防止反射强制创建新实例：

```java
private DoubleCheckSingleton() {  
    if (instance != null) {  
        throw new RuntimeException("单例已存在，禁止通过反射创建实例！");  
    }  
}  
```
### 九、总结

双重检查锁定单例模式是**懒汉式单例的优化版本**，通过`volatile`保证可见性和禁止指令重排，结合双重空检查与同步块，在**线程安全**和**性能**之间取得了平衡。适用于多线程环境下需要延迟初始化且对性能要求较高的场景，是工业级单例模式的常用实现方式。