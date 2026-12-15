
import Chart from "react-apexcharts"
import type{ApexOptions} from "apexcharts"

const PieChart = () => {

    const series=[40,30,20,10]
    const options:ApexOptions={
        chart:{
            type:"pie"
        },
        labels:["Kathmnandu","Birtanagar","Pokhara","Dharan"],
    legend:{
        position:"bottom",
        fontSize:"14px",
        fontWeight:"600",
        markers:{
            size:8
        }
    },
    dataLabels:{
        enabled:true,
        style:{
            fontSize:"14px",
            fontWeight:"600"
        }
    },
      colors: [
      "#4F46E5",
      "#06B6D4",
      "#10B981",
      "#F59E0B",
      "#EF4444",
    ],

            title:{
            text:"User location",
            align:"left",
            style:{
                fontSize:"32px",
                fontWeight:700,
                fontFamily:"Arial",
            }
        }
}
  return (
    <div>
        <Chart 
        options={options}
        series={series}
        type="pie"
        height="350"></Chart>
    </div>
  )
}

export default PieChart
