import {Component} from 'react'
import {BsSearch, BsFillBriefcaseFill} from 'react-icons/bs'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'

import Header from '../Header'

import './index.css'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]
const locationsList = [
  {
    label: 'Hyderabad',
    locationId: 'HYDERABAD',
  },
  {
    label: 'Bangalore',
    locationId: 'BANGALORE',
  },
  {
    label: 'Chennai',
    locationId: 'CHENNAI',
  },
  {
    label: 'Delhi',
    locationId: 'DELHI',
  },
  {
    label: 'Mumbai',
    locationId: 'MUMBAI',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

class Jobs extends Component {
  state = {
    profileApiStatus: apiConstants.initial,
    profileDetails: {},
    jobsApiStatus: apiConstants.initial,
    jobsList: [],
    searchInput: '',
    employmentTypeList: [],
    salaryRange: '',
    selectedLocationsList: [],
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobsList()
  }

  getProfileDetails = async () => {
    this.setState({profileApiStatus: apiConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    try {
      const response = await fetch(apiUrl, options)
      if (!response.ok) {
        this.setState({profileApiStatus: apiConstants.failure})
        return
      }
      const data = await response.json()
      const formattedData = {
        name: data.profile_details.name,
        profileImageUrl: data.profile_details.profile_image_url,
        shortBio: data.profile_details.short_bio,
      }
      this.setState({
        profileDetails: formattedData,
        profileApiStatus: apiConstants.success,
      })
    } catch {
      this.setState({profileApiStatus: apiConstants.failure})
    }
  }

  getJobsList = async () => {
    this.setState({jobsApiStatus: apiConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {
      searchInput,
      employmentTypeList,
      salaryRange,
      selectedLocationsList,
    } = this.state
    const employmentSearch = employmentTypeList.join()

    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentSearch}&minimum_package=${salaryRange}&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(apiUrl, options)
      if (!response.ok) {
        this.setState({jobsApiStatus: apiConstants.failure})
        return
      }
      const data = await response.json()
      console.log(data)
      const formattedData = data.jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        id: eachJob.id,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      let filteredJobList = formattedData
      if (selectedLocationsList.length !== 0) {
        filteredJobList = formattedData.filter(eachJob =>
          selectedLocationsList.includes(eachJob.location),
        )
      }
      this.setState({
        jobsList: filteredJobList,
        jobsApiStatus: apiConstants.success,
      })
    } catch {
      this.setState({jobsApiStatus: apiConstants.failure})
    }
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearchButton = () => {
    this.getJobsList()
  }

  onClickProfileRetry = () => {
    this.getProfileDetails()
  }

  onClickJobsRetry = () => {
    this.getJobsList()
  }

  onChangeEmploymentTypeCheckBox = event => {
    const {value, checked} = event.target
    this.setState(prevState => {
      if (checked) {
        return {employmentTypeList: [...prevState.employmentTypeList, value]}
      }
      return {
        employmentTypeList: prevState.employmentTypeList.filter(
          each => each !== value,
        ),
      }
    }, this.getJobsList)
  }

  onChangeLocationCheckBox = event => {
    const {value, checked} = event.target

    this.setState(prevState => {
      if (checked) {
        return {
          selectedLocationsList: [...prevState.selectedLocationsList, value],
        }
      }
      return {
        selectedLocationsList: prevState.selectedLocationsList.filter(
          each => each !== value,
        ),
      }
    }, this.getJobsList)
  }

  onChangeSalaryRangeRadioButton = event => {
    this.setState({salaryRange: event.target.value}, this.getJobsList)
  }

  renderSearchComponent = () => {
    const {searchInput} = this.state
    return (
      <>
        <input
          type="search"
          onChange={this.onChangeSearchInput}
          value={searchInput}
          className="search-input"
          placeholder="Search"
        />
        <button
          type="button"
          data-testid="searchButton"
          onClick={this.onClickSearchButton}
          className="search-button"
        >
          <BsSearch className="search-icon" />
        </button>
      </>
    )
  }

  renderProfileComponent = () => {
    const {profileApiStatus, profileDetails} = this.state
    const {name, profileImageUrl, shortBio} = profileDetails

    switch (profileApiStatus) {
      case apiConstants.success:
        return (
          <div className="profile-details">
            <img
              src={profileImageUrl}
              alt="profile"
              className="profile-image"
            />
            <h1 className="profile-name">{name}</h1>
            <p className="profile-bio">{shortBio}</p>
          </div>
        )
      case apiConstants.failure:
        return (
          <button
            type="button"
            className="profile-retry-button"
            onClick={this.onClickProfileRetry}
          >
            Retry
          </button>
        )
      case apiConstants.inProgress:
        return (
          <div className="loader-container" data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
          </div>
        )
      default:
        return null
    }
  }

  renderJobsListComponent = () => {
    const {jobsApiStatus, jobsList} = this.state

    switch (jobsApiStatus) {
      case apiConstants.success:
        if (jobsList.length === 0) {
          return (
            <>
              <img
                src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
                alt="no jobs"
                className="jobs-fail-image"
              />
              <h1 className="jobs-fail-heading">No Jobs Found</h1>
              <p className="jobs-fail-para">
                We could not find any jobs. Try other filters.
              </p>
            </>
          )
        }
        return (
          <ul className="jobs-list-container">
            {jobsList.map(eachJob => (
              <Link
                to={`/jobs/${eachJob.id}`}
                className="link-item"
                key={eachJob.id}
              >
                <li className="job-list-item">
                  <div className="top">
                    <img
                      src={eachJob.companyLogoUrl}
                      alt="company logo"
                      className="job-logo"
                    />
                    <div className="top-second">
                      <h1 className="job-title">{eachJob.title}</h1>
                      <div className="rating-div">
                        <FaStar className="star-icon" />
                        <p className="rating">{eachJob.rating}</p>
                      </div>
                    </div>
                  </div>
                  <div className="middle">
                    <div className="middile-loaction-and-jobtype">
                      <MdLocationOn className="location-icon" />
                      <p className="loaction-and-jobtype-text">
                        {eachJob.location}
                      </p>
                      <BsFillBriefcaseFill className="location-icon" />
                      <p className="loaction-and-jobtype-text">
                        {eachJob.employmentType}
                      </p>
                    </div>
                    <p className="package-text">{eachJob.packagePerAnnum}</p>
                  </div>
                  <hr className="job-border" />
                  <h1 className="description-heading">Description</h1>
                  <p className="description-para">{eachJob.jobDescription}</p>
                </li>
              </Link>
            ))}
          </ul>
        )
      case apiConstants.failure:
        return (
          <>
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
              onClick={this.onClickJobsRetry}
            >
              Retry
            </button>
          </>
        )
      case apiConstants.inProgress:
        return (
          <div className="loader-container" data-testid="loader">
            <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
          </div>
        )
      default:
        return null
    }
  }

  renderEmploymentTypeComponent = () => (
    <>
      <h1 className="side-filter-heading">Type of Employment</h1>
      <ul className="list-container">
        {employmentTypesList.map(eachType => (
          <li key={eachType.employmentTypeId} className="list-item">
            <input
              type="checkbox"
              value={eachType.employmentTypeId}
              id={eachType.employmentTypeId}
              onChange={this.onChangeEmploymentTypeCheckBox}
              className="input-box"
            />
            <label htmlFor={eachType.employmentTypeId} className="left-label">
              {eachType.label}
            </label>
          </li>
        ))}
      </ul>
    </>
  )

  renderSalaryRangeComponent = () => (
    <>
      <h1 className="side-filter-heading">Salary Range</h1>
      <ul className="list-container">
        {salaryRangesList.map(eachRange => (
          <li key={eachRange.salaryRangeId} className="list-item">
            <input
              name="salary"
              type="radio"
              value={eachRange.salaryRangeId}
              id={eachRange.salaryRangeId}
              onChange={this.onChangeSalaryRangeRadioButton}
              className="input-box"
            />
            <label htmlFor={eachRange.salaryRangeId} className="left-label">
              {eachRange.label}
            </label>
          </li>
        ))}
      </ul>
    </>
  )

  renderLocationComponent = () => {
    const {selectedLocationsList} = this.state

    return (
      <>
        <h1 className="side-filter-heading">Location</h1>
        <ul className="list-container">
          {locationsList.map(eachLocation => (
            <li key={eachLocation.locationId} className="list-item">
              <input
                type="checkbox"
                value={eachLocation.label}
                id={eachLocation.locationId}
                onChange={this.onChangeLocationCheckBox}
                className="input-box"
                checked={selectedLocationsList.includes(eachLocation.label)}
              />
              <label htmlFor={eachLocation.locationId} className="left-label">
                {eachLocation.label}
              </label>
            </li>
          ))}
        </ul>
      </>
    )
  }

  render() {
    return (
      <>
        <Header />
        <div className="jobs-main-container">
          <div className="small-search-container">
            {this.renderSearchComponent()}
          </div>
          <div className="left-container">
            <div className="profile-container">
              {this.renderProfileComponent()}
            </div>
            <hr className="border" />
            <div className="employment-type-container">
              {this.renderEmploymentTypeComponent()}
            </div>
            <hr className="border" />
            <div className="salary-range-container">
              {this.renderSalaryRangeComponent()}
            </div>
            <div className="salary-range-container">
              {this.renderLocationComponent()}
            </div>
          </div>
          <div className="right-container">
            <div className="large-search-container">
              {this.renderSearchComponent()}
            </div>
            <div className="jobs-sub-container-main-view">
              {this.renderJobsListComponent()}
            </div>
          </div>
        </div>
      </>
    )
  }
}
export default Jobs
