import React, { Component } from 'react'

export default class AddCounter extends Component {
  Add(num){
    this.props.addCount(num)
  }
  render() {
    return (
      <div>
        <button onClick={e=>this.Add(1)} >+1</button>
        <button onClick={e=>this.Add(5)} >+5</button>
        <button onClick={e=>this.Add(10)} >+10</button>
      </div>
    )
  }
}


