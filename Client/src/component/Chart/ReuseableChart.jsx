import React from 'react';
import { Chart } from 'react-chartjs-2';
import {
    BarController,
    BarElement,
    CategoryScale, // Make sure this is registered
    LinearScale,
    Title,
    Tooltip,
    Legend,
    Colors,
    Chart as chart,
    PointElement,
    LineController,
    LineElement
} from 'chart.js';

chart.register(
    BarController,
    BarElement,
    CategoryScale, // Register the CategoryScale
    LinearScale,
    Title,
    Tooltip,
    Legend,
    Colors,
    PointElement,
    LineController,
    LineElement,
);

const defaultColors = {
    backgroundColor: [
        'rgba(255, 99, 132, 0.2)',
        'rgba(54, 162, 235, 0.2)',
        'rgba(255, 206, 86, 0.2)',
        'rgba(75, 192, 192, 0.2)',
        'rgba(153, 102, 255, 0.2)',
        'rgba(255, 159, 64, 0.2)',
    ],
    borderColor: [
        'rgba(255, 99, 132, 1)',
        'rgba(54, 162, 235, 1)',
        'rgba(255, 206, 86, 1)',
        'rgba(75, 192, 192, 1)',
        'rgba(153, 102, 255, 1)',
        'rgba(255, 159, 64, 1)',
    ],
};

const ReuseableChart = ({
    type = 'bar',
    data,
    options = {},
    backgroundColor = defaultColors.backgroundColor,
    borderColor = defaultColors.borderColor
}) => {

    const updatedData = {
        ...data,
        datasets: data.datasets.map((dataset, index) => ({
            ...dataset,
            backgroundColor: dataset.backgroundColor || backgroundColor[index % backgroundColor.length],
            borderColor: dataset.borderColor || borderColor[index % borderColor.length],
            borderWidth: dataset.borderWidth || 1,
        })),
    };

    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: 'top',
            },
            tooltip: {
                enabled: true,
            },
        },
        scales: {
            x: {
                type: 'category',
            },
            y: {
                beginAtZero: true,
            },
        },
    };

    return <Chart type={type} data={updatedData} options={{ ...defaultOptions, ...options }} />;
};

export default ReuseableChart;
