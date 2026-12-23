document.addEventListener("DOMContentLoaded", () => {

    // Display current date
    const dateElement = document.getElementById("todayDate");
    dateElement.textContent = new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    // Weekly and monthly chart data (illustrative)
    const chartData = {
        week: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            values: [2.1, 2.8, 2.3, 3.5, 2.6, 2.9, 2.4]
        },
        month: {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
            values: [15.2, 18.4, 16.8, 18.6]
        }
    };

    const energyCanvas = document.getElementById("energyChart");

    const energyChart = new Chart(energyCanvas, {
        type: "line",
        data: {
            labels: chartData.week.labels,
            datasets: [{
                label: "Energy Usage",
                data: chartData.week.values,
                borderColor: "#7658e8",
                backgroundColor: "rgba(118,88,232,0.10)",
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 4,
                pointBackgroundColor: "#7658e8"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: context => context.parsed.y + " kWh"
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: "#f0f1f6" },
                    ticks: { font: { size: 10 } }
                },
                x: {
                    grid: { display: false },
                    ticks: { font: { size: 10 } }
                }
            }
        }
    });

    // Change chart period
    document.getElementById("chartPeriod").addEventListener("change", event => {
        const selected = chartData[event.target.value];
        energyChart.data.labels = selected.labels;
        energyChart.data.datasets[0].data = selected.values;
        energyChart.update();
    });

    // Appliance distribution chart
    new Chart(document.getElementById("applianceChart"), {
        type: "doughnut",
        data: {
            labels: ["Air Conditioner", "Refrigerator", "Washing Machine", "Others"],
            datasets: [{
                data: [38, 25, 20, 17],
                backgroundColor: ["#7658e8", "#4c9ae9", "#efa94d", "#27b986"],
                borderWidth: 0,
                hoverOffset: 5
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: "76%",
            plugins: {
                legend: { display: false }
            }
        }
    });

    // Sidebar active navigation
    const links = document.querySelectorAll(".nav-link");

    links.forEach(link => {
        link.addEventListener("click", () => {
            links.forEach(item => item.classList.remove("active"));
            link.classList.add("active");
        });
    });

});
