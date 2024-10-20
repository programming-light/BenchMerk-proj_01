import React from 'react';
import { Chart, Doughnut } from 'react-chartjs-2';
import {
    BarController,
    BarElement,
    CategoryScale,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    Colors,
    Chart as chart,
    PointElement,
    LineController,
    LineElement,
    PieController,
    ArcElement,
    DoughnutController
} from 'chart.js';

chart.register(
    BarController,
    BarElement,
    CategoryScale,
    LinearScale,
    Title,
    Tooltip,
    Legend,
    Colors,
    PointElement,
    LineController,
    LineElement,
    PieController,
    ArcElement,
    DoughnutController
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
    // Prepare the datasets with unique colors
    const updatedData = {
        ...data,
        datasets: data.datasets.map((dataset, index) => ({
            ...dataset,
            backgroundColor: dataset.backgroundColor || backgroundColor.slice(0, data.datasets[0].data.length),
            borderColor: dataset.borderColor || borderColor.slice(0, data.datasets[0].data.length),
            borderWidth: dataset.borderWidth || 1,
        })),
    };

    // Define default options
    const defaultOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                position: type === 'pie' || type === 'doughnut' ? 'left' : 'top',
                align: type === 'pie' || type === 'doughnut' ? 'center' : undefined,
                labels: {
                    color: 'rgba(0, 0, 0, 0.7)',
                    usePointStyle: type === 'pie' || type === 'doughnut',
                }
            },
            tooltip: {
                enabled: true,
            },
        },
        ...(type === 'line' || type === 'bar' ? {
            scales: {
                x: {
                    type: 'category',
                    grid: {
                        display: true,
                    },
                },
                y: {
                    beginAtZero: true,
                    grid: {
                        display: true,
                    },
                },
            },
        } : {
            cutout: type === 'doughnut' ? '50%' : undefined,
        }),
    };

    return <Chart type={type} data={updatedData} options={{ ...defaultOptions, ...options }} />;
};

export default ReuseableChart;
