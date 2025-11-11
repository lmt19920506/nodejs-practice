const fs = require("fs");
// 创建读取流对象
const rs = fs.createReadStream("xxx");
// 绑定data事件
rs.on("data", (chunk) => {
  // console.log('chunk')
  // console.log('chunk.length')
});
// end 可选事件
rs.on("end", () => {
  console.log("读取完成");
});
