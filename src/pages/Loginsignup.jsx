import React from 'react'
import "./CSS/LoginSignup.css"
const Loginsignup = () => {
  return (
    <div className='loginsignup'>
      <div className="loginsginup-container">
        <h1> Sign Up</h1>
        <div className="loginsignup-field">
<input type="text" placeholder='Your Name'  />
<input type="email" placeholder='Email Address' />
<input type="password" placeholder='Password' />
        </div>
        <button>Continue</button>
        <p className="loginsignup-login">Already Have An Account? <span>Login here</span></p>
        <div className="loginsignup-agree">
          <input type="checkbox" name='' id='' />
          <p>By continuing i agree to the trem of use & privace policy.</p>
        </div>
      </div>
    </div>
  )
}

export default Loginsignup
