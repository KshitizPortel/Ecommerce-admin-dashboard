import Chart from 'react-apexcharts'
import type{ApexOptions} from "apexcharts"

const Barchart = () => {

    const series=[
        {
            name:"Sales",
            data:[30,40,50,20,60]
        }
    ]
    const options:ApexOptions={
        chart:{
            type:"bar",
            toolbar:{
                show:false
            },
        animations:{
            enabled:true,
            speed:800
        }
        },
        xaxis:{
            categories:["Jan","Feb","Mar","Apr","May"],
            labels:{
                style:{
                    fontWeight:"500",
                    fontSize:"16px",
                    fontFamily:"Arial"
                }
            }
        },
        yaxis:{
            labels:{
                style:{
                    fontWeight:"500",
                    fontFamily:"Arial",
                    fontSize:"16px"
                }
            }
        },
        legend:{
            show:true,
            position:"top",
            horizontalAlign:"right",
            fontSize:"16px",
            fontWeight:"500",
            fontFamily:"Arial"
        },
        title:{
            text:"Monthly Sales",
            align:"left",
            style:{
                fontSize:"32px",
                fontWeight:700,
                fontFamily:"Arial",
            }
        }

    }

  return (
    <div className="w-160 h-100 p-10">
      <Chart
      options={options}
      series={series}
      type="bar"
      height={350}

      />
    </div>
  )
}

export default Barchart
