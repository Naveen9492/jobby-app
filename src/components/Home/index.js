import {Component} from 'react'
import {Link} from 'react-router-dom'
import Header from '../Header'
import './index.css'

class Home extends Component {
  renderHomeView = () => (
    <div className="home-main-container">
      <h1 className="home-heading">Find The Job That Fits Your Life</h1>
      <p className="home-para">
        Millions of people are searching for jobs, salary information, company
        reviews. Find the job that fits your abilities and potential.
      </p>
      <Link to="/jobs" className="link-item-home">
        <button
          type="button"
          className="find-jobs-button"
          onClick={this.onClickFindJobs}
        >
          Find Jobs
        </button>
      </Link>
    </div>
  )

  render() {
    return (
      <>
        <Header />
        {this.renderHomeView()}
      </>
    )
  }
}
export default Home
