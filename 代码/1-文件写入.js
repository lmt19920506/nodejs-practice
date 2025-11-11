/**
 * 需求：
 * 新建一个文件，座右铭.txt，内容为“学而时习之，不亦说乎？”
 */

// 1.导入fs模块
const fs = require("fs");

// 2.使用fs.writeFile()方法写入文件
fs.writeFile("./座右铭.txt", "学而时习之，不亦说乎？", (err) => {
  // 3.如果err的值为null，表示写入成功
  if (err) {
    console.log("文件写入失败", err);
    return;
  }
  console.log("文件写入成功");
});
