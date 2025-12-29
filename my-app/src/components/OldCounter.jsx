import { Component } from "react";

class OldCounter extends Component {

  // constructor is called before the render method, no matter who is placed where. 
  constructor(props) {
    super(props)
    this.state = {
      count: 0,
      count2: 0,
    }
    console.log(this.props)
    console.log('constructor')
  }

  render() {
    console.log('render')
    // console.log(this.props);
    const { name } = this.props
    const { count, count2 } = this.state

    return(
      <>
      <div>
        <h1>{name}</h1>
        <h2>Count: {count}</h2>
        <div>
          <button onClick={() => this.setState({count: count + 1})}> Increment </button>
          <button onClick={() => this.setState({count: count - 1})}> Decrement </button>
        </div>
      </div>

      <div>
        <h2>Count: {count2}</h2>
        <div>
          <button onClick={() => this.setState({count2: count2 + 1})}> Increment </button>
          <button onClick={() => this.setState({count2: count2 - 1})}> Decrement </button>
        </div>
      </div>
      </>
    )
  }
}

export default OldCounter

