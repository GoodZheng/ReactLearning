import React, { Component } from 'react'
import TabControls from './TabControls/index'
import Popular from './Popular/index'
import NewMusic from './NewMusic/index'
import Choiceness from './Choiceness'

export class App extends Component {
    constructor(props) {
        super(props)

        this.state = {
            titles: ["流行", "新款", "精选"],
            tabIndex: 0
        }
    }

    tabClick(index) {
        this.setState({
            tabIndex: index
        })
    }

    render() {
        const {titles, tabIndex} = this.state
        return (
            <div>
                <TabControls titles={titles} tabClick={index=> this.tabClick(index)}/>
                
                {tabIndex === 0 && <Popular/>}
                {tabIndex === 1 && <NewMusic/>}
                {tabIndex === 2 && <Choiceness/>}
            </div>
        )
    }
}

export default App