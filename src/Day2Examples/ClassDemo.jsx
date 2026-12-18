import React, { Component } from 'react'

export default class ClassDemo extends Component {
    constructor(props) {
      super(props)
        this.state={
            count:0
        }
    }
    increment=()=>{
        this.setState(
            {
            count:this.state.count+1
            }
        )
    }
     decrement=()=>{
        this.setState(
            {
            count:this.state.count-1
            }
        )
    }
     reset=()=>{
        this.setState(
            {
            count:0
            }
        )
    }
  render() {
    return (
      <div>
        <h1>Count : {this.state.count}</h1>
        <button onClick={this.increment}>Increment+1</button>
        <button onClick={this.decrement}>Decrement-1</button>
        <button onClick={this.reset}>Reset</button>
      </div>
    )
  }
}
