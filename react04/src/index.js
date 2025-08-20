// import { ReactDOM} from "react"
import ReactDOM from "react-dom/client"  //最新版本 ReactDOM 的引入方式
import React from "react"
import App_class from "./01_类组件与函数组件/App_class"   // 内部是default导出  如果是引号，内部是 export {}  导出 
import App_fuc from "./01_类组件与函数组件/App_fuc"
import App from "./04_组件通信示例/App"

const ele = <div>
    <App />
</div>

// 通过元素的id属性获取DOM元素，性能稍好
// const root = ReactDOM.createRoot(document.getElementById('root'))
// 通过CSS选择器语法获取DOM元素，性能稍差
const root = ReactDOM.createRoot(document.querySelector('#root'))

root.render(ele)
