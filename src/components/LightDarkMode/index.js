import React, { useState } from 'react'
import './index.css'

const LightDarkMode = () => {
  const [isDarkMode, setIsDarkMode] = useState(true)

  const toggleMode = () => setIsDarkMode(prev => !prev)

  return (
    <div className={isDarkMode ? 'dark-container' : 'light-container'}>
      <h1 className={isDarkMode ? 'dark-heading' : 'light-heading'}>
        {isDarkMode ? 'Dark Mode' : 'Light Mode'}
      </h1>
      <button className="mode-button" onClick={toggleMode}>
        {isDarkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </div>
  )
}

export default LightDarkMode
