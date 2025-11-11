// 1.引入fs模块
const fs = require("fs");

// 需求：使用流的方式写入文件 观书有感.txt，内容为“半亩方塘一鉴开，天光云影共徘徊。”
// 2.创建写入流对象
const ws = fs.createWriteStream("./观书有感.txt");
// 3.write
ws.write("半亩方塘一鉴开，\r\n");
ws.write("天光云影共徘徊。");
// 4.关闭通道
ws.close();
