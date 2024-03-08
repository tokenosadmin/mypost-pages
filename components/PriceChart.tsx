import * as React from 'react';
import { LineChart } from '@mui/x-charts/LineChart';
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement,
Title, Tooltip, Legend } from "chart.js";
// import "chartjs-plugin-zoom";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

let res = [
  { date: "0", value: 0 },
  { date: "1", value: 0.02 },
  { date: "5", value: 0.05 },
  { date: "10", value: 0.2 },
  { date: "20", value: 0.8 },
  { date: "50", value: 5 },
  { date: "100", value: 20 },
]
const data = {
  labels: res.map((e) => e.date + ' ' + 'bought'),
  datasets: [
    {
      label: "Price (in SUI)",
      data: res.map((e) => e.value),
      fill: true,
      backgroundColor: "#45b3e0",
      borderColor: "#45b3e0"
    }
  ]
};

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: '',
    },
  },
};

export default function PriceChart() {
  return (
    <div className='mx-auto flex flex-1 justify-center'>
         <Line data={data} options={options}/>
    </div>
       
    
  );
}