import React from 'react'

const LocalStorage3 = () => {

    const local = "This is React"
    const disk = "This is Task"

    localStorage.setItem('data', local)
    localStorage.setItem('data', disk)
  return (
    <div>
        {/* <h1>{disk}</h1> */}
    </div>
  )
}

export default LocalStorage3
