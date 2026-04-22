import {Component} from 'react'
import Cookies from 'js-cookie'
import {FiExternalLink} from 'react-icons/fi'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import './index.css'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobItemDetails extends Component {
  state = {jobDetailsMain: {}, apiStatus: apiConstants.initial}

  componentDidMount() {
    this.getJobDetails()
  }

  getJobDetails = async () => {
    this.setState({apiStatus: apiConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    try {
      const response = await fetch(apiUrl, options)
      console.log(response)
      if (!response.ok) {
        this.setState({apiStatus: apiConstants.failure})
        return
      }
      const data = await response.json()
      const formattedData = {
        jobDetails: {
          companyLogoUrl: data.job_details.company_logo_url,
          companyWebsiteUrl: data.job_details.company_website_url,
          employmentType: data.job_details.employment_type,
          id: data.job_details.id,
          jobDescription: data.job_details.job_description,
          lifeAtCompany: {
            description: data.job_details.life_at_company.description,
            imageUrl: data.job_details.life_at_company.image_url,
          },
          location: data.job_details.location,
          packagePerAnnum: data.job_details.package_per_annum,
          rating: data.job_details.rating,
          skills: data.job_details.skills.map(eachSkill => ({
            imageUrl: eachSkill.image_url,
            name: eachSkill.name,
          })),
          title: data.job_details.title,
        },
        similarJobs: data.similar_jobs.map(eachJob => ({
          companyLogoUrl: eachJob.company_logo_url,
          employmentType: eachJob.employment_type,
          id: eachJob.id,
          jobDescription: eachJob.job_description,
          location: eachJob.location,
          rating: eachJob.rating,
          title: eachJob.title,
        })),
      }
      this.setState({
        jobDetailsMain: formattedData,
        apiStatus: apiConstants.success,
      })
    } catch {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  onClickJobRetry = () => {
    this.getJobDetails()
  }

  renderSuccessView = () => {
    const {jobDetailsMain} = this.state
    const {jobDetails, similarJobs} = jobDetailsMain

    return (
      <div className="job-details-container">
        <div className="job-details-card">
          <div className="job-details-top">
            <img
              src={jobDetails.companyLogoUrl}
              alt="job details company logo"
              className="job-details-company-logo"
            />
            <div className="job-details-top-second">
              <h1 className="job-details-title">{jobDetails.title}</h1>
              <div className="job-details-rating-div">
                <FaStar className="job-details-star-icon" />
                <p className="job-details-rating">{jobDetails.rating}</p>
              </div>
            </div>
          </div>
          <div className="job-details-middle">
            <div className="job-details-middile-loaction-and-jobtype">
              <MdLocationOn className="job-details-location-icon" />
              <p className="job-details-loaction-and-jobtype-text">
                {jobDetails.location}
              </p>
              <BsFillBriefcaseFill className="job-details-location-icon" />
              <p className="job-details-loaction-and-jobtype-text">
                {jobDetails.employmentType}
              </p>
            </div>
            <p className="job-details-package-text">
              {jobDetails.packagePerAnnum}
            </p>
          </div>
          <hr className="job-details-border" />
          <div className="job-details-description-div">
            <h1 className="job-details-description-heading">Description</h1>
            <a className="link-button" href={jobDetails.companyWebsiteUrl}>
              <p className="visit-text">Visit</p>
              <FiExternalLink className="external-icon" />
            </a>
          </div>
          <p className="job-details-description-para">
            {jobDetails.jobDescription}
          </p>
          <h1 className="job-details-skills-heading">Skills</h1>
          <ul className="skills-list-container">
            {jobDetails.skills.map(eachSkill => (
              <li className="skill-list-item" key={eachSkill.name}>
                <img
                  src={eachSkill.imageUrl}
                  className="skill-image"
                  alt={eachSkill.name}
                />
                <p className="skill-name">{eachSkill.name}</p>
              </li>
            ))}
          </ul>
          <h1 className="job-details-skills-heading">Life At Company</h1>
          <div className="life-at-company-div">
            <p className="life-at-company-para">
              {jobDetails.lifeAtCompany.description}
            </p>
            <img
              src={jobDetails.lifeAtCompany.imageUrl}
              alt="life at company"
              className="life-at-company-image"
            />
          </div>
        </div>

        <h1 className="similar-jobs-heading">Similar Jobs</h1>
        <ul className="similar-jobs-list-container">
          {similarJobs.map(eachJob => (
            <li className="similar-job-card" key={eachJob.id}>
              <div className="heading-div">
                <img
                  src={eachJob.companyLogoUrl}
                  className="similar-job-company-logo"
                  alt="similar job company logo"
                />
                <div>
                  <h1 className="similar-job-title">{eachJob.title}</h1>
                  <div className="similar-job-rating-div">
                    <FaStar className="similar-job-star-icon" />
                    <p className="similar-job-rating">{eachJob.rating}</p>
                  </div>
                </div>
              </div>
              <h1 className="similar-job-description-heading">Description</h1>
              <p className="similar-job-description-para">
                {eachJob.jobDescription}
              </p>
              <div className="similar-job-loaction-and-jobtype-div">
                <MdLocationOn className="similar-job-location-icon" />
                <p className="similar-job-loaction-and-jobtype-text">
                  {eachJob.location}
                </p>
                <BsFillBriefcaseFill className="similar-job-location-icon" />
                <p className="similar-job-loaction-and-jobtype-text">
                  {eachJob.employmentType}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  renderFailedView = () => (
    <div className="job-details-failed-div">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="jobs-fail-image"
      />
      <h1 className="jobs-fail-heading">Oops! Something Went Wrong</h1>
      <p className="jobs-fail-para">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        type="button"
        className="jobs-failed-button"
        onClick={this.onClickJobRetry}
      >
        Retry
      </button>
    </div>
  )

  renderLoaderView = () => (
    <div className="loader-div">
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
      </div>
    </div>
  )

  renderFinalView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiConstants.success:
        return this.renderSuccessView()
      case apiConstants.failure:
        return this.renderFailedView()
      case apiConstants.inProgress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        {this.renderFinalView()}
      </>
    )
  }
}
export default JobItemDetails
