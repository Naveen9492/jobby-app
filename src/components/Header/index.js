import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {TiHome} from 'react-icons/ti'
import {BsBriefcaseFill} from 'react-icons/bs'
import {FiLogOut} from 'react-icons/fi'
import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <div className="header-container">
      <Link to="/" className="link-item">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="website-logo-image"
        />
      </Link>
      <ul className="menu-options-large-container">
        <Link to="/" className="link-item">
          <li className="menu-name">Home</li>
        </Link>
        <Link to="/jobs" className="link-item">
          <li className="menu-name">Jobs</li>
        </Link>
        <li>
          <button
            type="button"
            className="logout-button-text"
            onClick={onClickLogout}
          >
            Logout
          </button>
        </li>
      </ul>
      <div className="menu-options-small-container">
        <Link to="/" className="link-item">
          <TiHome className="menu-icon" />
        </Link>
        <Link to="/jobs" className="link-item">
          <BsBriefcaseFill className="menu-icon" />
        </Link>
        <button
          type="button"
          className="logout-button-icon"
          onClick={onClickLogout}
        >
          <FiLogOut className="menu-icon" />
        </button>
      </div>
    </div>
  )
}
export default withRouter(Header)
