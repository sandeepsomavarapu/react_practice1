
import React, { Component } from 'react'

export default class LifeCycleDemo extends Component {
    constructor(props) {
      super(props)
    
      this.state = {
         count:0
      }
      console.log("1.Constructor Called")
    }
    componentDidMount(){
        console.log("3.component is inserted into DOM")
    }
    componentDidUpdate(prevProps,prevState)
    {
        console.log("4.Component is Updated")
        console.log("Previous Count",prevState.count)
        console.log("Current Count ",this.state.count)
    }
    componentWillUnmount(){
        console.log("5.Component is unmounted")
    }
    handleClick=()=>{
        this.setState(prevState=>({
                count:prevState.count+1
        }))
    }
  render() {
    console.log("2.Render Called")
    return (
      <div>
        <h1>Life Cycle Demo</h1>
        <h2>Count :{this.state.count}</h2>
        <button onClick={this.handleClick}>Increment</button>
      </div>
    )
  }
}
