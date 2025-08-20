import React, { Component } from 'react'
import Main from './c-copns/Main'
import AddCounter from './c-copns/AddCount'

export class App extends Component {
    constructor(props) {
        super(props)
        this.state = {
            banners: "Hello World App",
            count: 100
        }
    }
  changeCount(num) {
    this.setState({
      count: this.state.count + num
    })
  }

  render() {
    const {banners, count} = this.state
    return (
      <div>
        <h2>当前计数：{count}</h2>
        <AddCounter addCount={ (count)=>this.changeCount(count)}/> 
        <Main banners = {banners}/>
      </div>
    )
  }
}
export default App  

