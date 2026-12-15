
import { Outlet } from 'react-router-dom'
import Topheader from '../components/Topheader'
import Sidebar from '../components/sidebar/Sidebar'


const Dashboardlayout = () => {
  return (
    <>
    <div className="flex w-full min-h-screen items-stretch">
        <Sidebar/>
        <div className="flex-1 min-w-0 flex flex-col">
          <Topheader/>

          <main className="flex-1 min-w-0">
            <Outlet/>
          </main>
        </div>
    </div>
    </>
  )
}

export default Dashboardlayout

