import React from 'react'
import "./Dashboard.css";
import EventCalendar from "../components/EventCalendar";
import EarningsChart from "../components/EarningsChart";
import { useNavigate } from "react-router-dom";
 

function Dashboard() {
  const navigate=useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  


  
  return (
    <div className='container-fluid bg-light min-vh-100 p-3 p-md-4'>
      
          <div className='card border-0 shadow-sm p-3 mb-4'>
            <div className='d-flex flex-column flex-md-row justify-content-between align-items-center gap-3'>
              <h2 className='mb-0'>Dashboard</h2>
              <input
              type='text'
              className='form-control search-input'
              placeholder='Search...'
              style={{maxWidth:"300px"}}
              />
              <div className='d-flex align-items-center'>
                 <span className='me-3'>Welcome, {user?.name}</span>
                <i className='bi bi-bell fs-4 me-3'></i>
                <img
                 src='https://i.pravatar.cc/40'
                 alt='Profile'
                 className='rounded-circle'
                 />
              </div>
            </div>
          </div>
          <div className='row g-3 mb-4'>
            <div className='col-12 col-sm-6 col-lg-3'>
              <div className='card stat-card shadow-sm border-0'>
                <div className='card-body'>
                  <h6>Students</h6>
                  <h2>12478</h2>
                </div>
              </div>
            </div>
            <div className='col-12 col-sm-6 col-lg-3'>
              <div className='card stat-card shadow-sm border-0'>
                <div className='card-body'>
                  <h6>Teachers</h6>
                  <h2>478</h2>
                </div>
              </div>
            </div>
            <div className='col-12 col-sm-6 col-lg-3'>
              <div className='card stat-card shadow-sm border-0'>
                <div className='card-body'>
                  <h6>Parents</h6>
                  <h2>8908</h2>
                </div>
              </div>
            </div>
            <div className='col-12 col-sm-6 col-lg-3'>
              <div className='card stat-card shadow-sm border-0'>
                <div className='card-body'>
                  <h6>Earnings</h6>
                  <h2>$42.8k</h2>
                </div>
              </div>
            </div>
          </div>
          <div className='row g-3 mb-4'>
            <div className='col-12 col-lg-8'>
              <div className='card shadow-sm border-0 h-100'>
                <div className='card-body'>
                  <h4>Total Earnings</h4>
                  <EarningsChart />
                
                  </div>
              </div>
            </div>
            <div className='col-12 col-lg-4'>
              <div className='card shadow-sm border-0 h-100'>
                <div className='card-body'>
                  <h4>Events Calendar</h4>
                  <EventCalendar />
                  </div>
              </div>
            </div>
          </div>
          <div className='row g-3'>
            <div className='col-12 col-lg-7'>
              <div className='card border-0 shadow-sm'>
                <div className='card-body'>
                  <h4>Top Performer</h4>
                  <table className='table mt-3'>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Class</th>
                        <th>Rank</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>John</td>
                        <td>6th</td>
                        <td>98%</td>
                      </tr>
                      <tr>
                        <td>Emma</td>
                        <td>8th</td>
                        <td>97%</td>
                      </tr>
                      <tr>
                        <td>David</td>
                        <td>5th</td>
                        <td>96%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
            <div className='col-12 col-lg-5'>
              <div className='card border-0 shadow-sm mb-3'>
                <div className='card-body text-center'>
                  <h4>Attendance</h4>
                  <div className='attendance-circle'>
                    84%
                  </div>
                  <h5>Students Present</h5>
                </div>
              </div>
              <div className='card community-card text-white border-0'>
                <div className='card-body text-center'>
                  <h4>Join the Community</h4>
                  <button className='btn btn-light mt-3'>
                    Explore Now
                  </button>
                  
          
        </div>
        </div>
        </div>
        </div>
        </div>
  )
}

export default Dashboard