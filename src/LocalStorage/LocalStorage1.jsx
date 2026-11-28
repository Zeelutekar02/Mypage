import React from 'react'

const LocalStorage1 = () => {

  const data = "This is localstorage"

  localStorage.setItem('data', data)
  return (
    <div>
      <h1>{data}</h1>
    </div>
  )
}

export default LocalStorage1

