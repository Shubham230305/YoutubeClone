import React from 'react'
import Style from '../css/Sidebar.module.css'

const Sidebar = ({ toggle }) => {
  console.log(toggle)
  return (
    <aside className={`${toggle?Style.sidebar:""}`}>

      
      
    </aside>
  )
}

export default Sidebar