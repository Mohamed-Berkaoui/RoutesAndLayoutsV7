import Aside from './compnents/Aside'
import { Outlet } from 'react-router'

function Dashboard() {
  return (
    <div>
        <Aside/>
        <Outlet/>
    </div>
  )
}

export default Dashboard