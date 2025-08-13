import React from 'react'
import TopNav from './TopNav';

function HomePage() {
  let current_user = JSON.parse(localStorage.getItem('user_details'));
  
  return (  
    <>
      <TopNav/>
      <div className="container">
        <h3>Home Page</h3>
      </div>
    </>
  )
}

export default HomePage
