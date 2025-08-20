import React, { Component } from 'react'
import './style.css'

export class TabControls extends Component {
  constructor(props) {
    super(props)
    this.state = {
      cutrrentIndex: 0,
    }
  }

  clickItem(index) {
    this.props.tabClick(index)
    this.setState({
      cutrrentIndex: index
    })
  }

  render() {
    const {titles} = this.props
    const {cutrrentIndex} = this.state
    return (
      <div className='tab-control'>
        {
            titles.map((item, index) => (
                <div 
                  key={index} 
                  className={`item ${index === cutrrentIndex ? 'active' : ''}`}
                  onClick={() => this.clickItem(index)}
                >
                    <span className='text'>{item}</span>
                </div>
            ))
        }
      </div>
    )
  }
}

export default TabControls