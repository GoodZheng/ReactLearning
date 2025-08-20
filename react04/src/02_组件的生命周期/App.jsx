import React from "react";

export default class App extends React.Component { 
    constructor(props) {
        console.log("constructor")
        super(props)
        this.state = {
            message: "Hello World"
        }
    }


    componentDidMount() {
        console.log("componentDidMount")
        setTimeout(() => {
            this.setState({
                message: "Hello React",
                isShow: true
            })
        }, 2000)
    }

    componentDidUpdate() { 
        console.log("componentDidupdate")
    }

    componentWillUnmount() { 
        console.log("componentWillUnmount")
    }

    changeText() {
        this.setState({
            message: "It's " + Date.now()
        })
    }

    isShowApp() { 
        this.setState({
            isShow: !this.state.isShow
        })
    }

    render() {
        console.log("render")
        const { message, isShow } = this.state
        return (
            <div>
                {isShow && <h1>{this.state.message}</h1>}
                <button onClick={() => this.changeText()}>Change Text</button>
                <button onClick={() => this.isShowApp()}>显示/隐藏</button>
            </div>
        )
    }
}
// export default App;
