/**
 * 需求：
 * 在座右铭.txt文件的内容后面，追加一行“温故而知新，可以为师矣。”
 */

const fs = require("fs");

fs.appendFile("./座右铭.txt", "\n温故而知新，可以为师矣。", (err) => {
  if (err) {
    console.log("文件追加失败", err);
    return;
  }
  console.log("文件追加成功");
});
