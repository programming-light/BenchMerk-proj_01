import React from 'react'
import { RouterProvider } from 'react-router-dom'
import router from './Router/router'
import disableDevtool from 'disable-devtool';
const App = () => {
  
  React.useEffect(() => {
    disableDevtool()
  }, [])
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App