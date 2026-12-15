import Card from "../components/cards/Card"
import Areachart from "../components/charts/Areachart"
import Barchart from "../components/charts/Barchart"
import PieChart from "../components/charts/PieChart"
import Catergorytable from "../components/tables/Catergorytable"
import Ordertable from "../components/tables/Ordertable"
import Producttable from "../components/tables/Producttable"
import Usertable from "../components/tables/Usertable"

const Dashboard = () => {
  return (
    <>
 
      <div className="w-full  space-y-6">
        <Card/>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full min-w-0">
          <div className="w-full min-w-0">
            <Areachart/>
          </div>
          <div className="w-full min-w-0">
            <Barchart/>
          </div>
          <div className="w-full min-w-0">
            <PieChart/>
          </div>
        </div>
          <div className="flex flex-col gap-10 w-full min-w-0">
            <Ordertable/>
            <Usertable/>
            <Producttable/>
            <Catergorytable/>
          </div>
        </div>
    </>
  )
}

export default Dashboard
