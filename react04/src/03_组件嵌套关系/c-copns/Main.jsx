import React, { Component } from 'react'
import PropTypes from 'prop-types'

export class Main extends Component {
  render() {
    return (
      <div>
        <div>
            <p>{this.props.banners}</p>
        </div>
      </div>
    )
  }
}

// 验证类型
Main.propTypes = {
  banners: PropTypes.string.isRequired
}
// 默认值
Main.defaultProps = {
  banners: "Hello World"
}
export default Main



