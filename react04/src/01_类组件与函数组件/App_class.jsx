import React from "react"

class App_class extends React.Component {
    constructor(props) {
      super(props)
      this.state = {
        message: "Hello World"
      }
    }
  render() {
    const { message } = this.state
    return (
      <div>
        <h1>message</h1>
      </div>
    )
  }
}
export default App_class