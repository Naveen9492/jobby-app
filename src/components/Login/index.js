import Cookies from 'js-cookie'
import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import './index.css'

class Login extends Component {
  state = {username: '', password: '', showError: false, errorMsg: ''}

  onChangeUsername = event => {
    this.setState({username: event.target.value, showError: false})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value, showError: false})
  }

  onClickLogin = async event => {
    event.preventDefault()
    const {history} = this.props
    const {username, password} = this.state
    const userDetails = {username, password}
    const apiUrl = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok) {
      const accessToken = data.jwt_token
      Cookies.set('jwt_token', accessToken, {expires: 20})
      history.replace('/')
    } else {
      this.setState({showError: true, errorMsg: data.error_msg})
    }
  }

  renderLoginForm = () => {
    const {username, password, showError, errorMsg} = this.state
    return (
      <form className="form-container" onSubmit={this.onClickLogin}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="login-form-logo"
        />
        <div className="input-div">
          <label htmlFor="username" className="label">
            USERNAME
          </label>
          <input
            type="text"
            id="username"
            value={username}
            className="input-field"
            placeholder="username"
            onChange={this.onChangeUsername}
          />
        </div>
        <div className="input-div">
          <label htmlFor="password" className="label">
            PASSWORD
          </label>
          <input
            type="password"
            id="password"
            value={password}
            className="input-field"
            placeholder="password"
            onChange={this.onChangePassword}
          />
        </div>
        <button type="submit" className="login-button">
          Login
        </button>
        {showError && <p className="error-msg">*{errorMsg}</p>}
      </form>
    )
  }

  render() {
    const accessToken = Cookies.get('jwt_token')
    if (accessToken !== undefined) {
      return <Redirect to="/" />
    }
    return <div className="login-main-container">{this.renderLoginForm()}</div>
  }
}
export default Login
