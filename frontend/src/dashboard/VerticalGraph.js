import React from "react";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const options = {
  responsive: true,

  maintainAspectRatio: false,

  plugins: {
    legend: {
      position: "top",
    },

    title: {
      display: true,
      text: "Holdings",
      font: {
        size: 16,
      },
    },
  },

  scales: {
    x: {
      ticks: {
        maxRotation: 45,
        minRotation: 0,
        autoSkip: true,
      },
    },

    y: {
      beginAtZero: true,
    },
  },
};

export function VerticalGraph({ data }) {
  return (
    <div className="container-fluid p-0">

      <div
        className="position-relative w-100"
        style={{ height: "clamp(250px, 40vw, 400px)" }}
      >
        <Bar
          options={options}
          data={data}
        />
      </div>

    </div>
  );
}