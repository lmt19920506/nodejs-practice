/**
 * 需求：
 *  复制【资料】文件下的【视频拍摄.mp4】
 */

const fs = require("fs");
// 方式一 readFile
const fn1 = () => {
  // 读取文件
  let data = fs.readFileSync("../资料/视频拍摄.mp4");
  console.log("data===", data);
  // 写入文件
  fs.writeFileSync("../资料/视频拍摄-2.mp4", data);
};
// fn1();

// 方式二 流式操作
const fn2 = () => {
  // 创建读取流对象
  const rs = fs.createReadStream("../资料/视频拍摄.mp4");
  // 创建写入流对象
  const ws = fs.createWriteStream("../资料/视频拍摄-3.mp4");
  // 绑定data事件
  rs.on("data", (chunk) => {
    ws.write(chunk);
  });
};
fn2();
