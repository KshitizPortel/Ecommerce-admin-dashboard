import Chart from 'react-apexcharts'
import type{ApexOptions} from "apexcharts"

const Areachart = () => {
    const series=[
        {
            name:'Revenue',
            data:[20,30,40,50]
        },
        {
            name:"sales",
            data:[30,50,70,90]
        }
    ]
    const options:ApexOptions={
        chart:{
            type:"area",
            toolbar:{
                show:false
            },
            zoom:{
                enabled:false
            },
        },
        colors:["#3C50E0","#80CAEE"],
        dataLabels:{
            enabled:false
        },
        stroke:{
            curve:"smooth",
            width:3
        },
        fill:{
            type:"gradient",
            gradient:{
                shadeIntensity:1,
                opacityFrom:0.4,
                opacityTo:0.05,
                stops:[0,90,100]
            },
        },
        legend:{
            show:true,
            position:"top",
            horizontalAlign:"left"
        },
        xaxis:{
            categories:[
                "Jan","Feb","Mar","Apr"
            ],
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
                formatter:(value)=> `$${value}`,
                style:{
                    fontFamily:"Arial",
                    fontSize:"16px",
                    fontWeight:"500"
                }
            },
        },

        // tooltip:{
        //     y:{
        //         formatter:(value)=>`$${value}`
        //     },
        // },
    }
  return (
    <div className="w-150 h-100 font-bold text-2xl p-10">
        <h2>Total revenue</h2>
        <Chart 
            options={options}
            series={series}
            type="area"
            height={350}
        />
    </div>
  )
}

export default Areachart
