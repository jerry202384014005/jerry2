# 作者：马晨鑫（Jerry）
# 版本：V0.1
# 运行方式：python index.py

# 第一行输出，最简单的 hello world
print("我的羽毛球用品清单")
print("作者：Jerry")

# 创建一个列表，存放 3 个羽毛球拍品牌
rackets = ["尤尼克斯", "李宁", "胜利"]

# 用 for 循环把列表里的内容一个一个打印出来
for r in rackets:
    print("球拍：", r)

# 用 len 数出列表里有几个元素
print("一共有", len(rackets), "支球拍")

# 用 if 做一次简单判断
if len(rackets) >= 3:
    print("球拍数量够了")
else:
    print("球拍还不够")

print("程序结束")
