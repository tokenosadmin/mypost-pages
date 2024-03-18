import * as React from 'react';
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, LineElement, PointElement,
Title, Tooltip, Legend, Filler } from "chart.js";
import { GetServerSideProps } from 'next';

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
  { date: "1", value: 0.002 },
  { date: "2", value: 0.008 },
  { date: "5", value: 0.05 },
  { date: "10", value: 0.2 },
  { date: "20", value: 0.8 },
  { date: "50", value: 5 },
  { date: "100", value: 20 },
  { date: "200", value: 80 },
  { date: "500", value: 500 },
]

const data = {
  labels: res.map((e: any) => e.date + ' ' + 'bought'),
  datasets: [
    {
      label: "Price (in SUI)",
      data: res.map((e: any) => e.value),
      // fill: true,
      backgroundColor: "#45b3e0",
      borderColor: "#45b3e0"
    }
  ]
};

const options = {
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


export default function PriceChart({ res } : { res:any[] }) {




  return (
    <div className='mx-auto flex flex-1 justify-center'>
         <Line data={data} options={options}/>
    </div>
  );
}