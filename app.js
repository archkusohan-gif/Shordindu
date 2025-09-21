// Premium Business Intelligence Dashboard JavaScript
class ShordinduAnalytics {
    constructor() {
        this.data = {
            executiveKpis: {
                totalRevenue: {value: 17300000, growth: 23.5, sparkline: [12, 15, 18, 16, 20, 24, 22, 28, 25, 30, 35, 32]},
                customerAcquisition: {value: 450, cost: 280, trend: "up"},
                avgOrderValue: {value: 2850, monthlyChange: 12.3},
                profitMargin: {value: 34.2, yoyChange: 5.8},
                customerSat: {value: 4.6, outOf: 5, sentiment: "excellent"},
                marketShare: {value: 18.5, competitors: ["Brand A: 22%", "Brand B: 19%", "Others: 40.5%"]}
            },
            advancedProductPerformance: {
                categories: {
                    "Salwar-Kameez": {revenue: 4500000, units: 1580, margin: 32.1, trend: "up", topItem: "Embroidered Cotton Set"},
                    "Saree": {revenue: 6200000, units: 2100, margin: 38.5, trend: "up", topItem: "Silk Wedding Collection"},
                    "Panjabi": {revenue: 2800000, units: 950, margin: 28.7, trend: "stable", topItem: "Premium Cotton Panjabi"},
                    "Dresses": {revenue: 3800000, units: 1340, margin: 35.2, trend: "up", topItem: "Designer Fusion Dress"}
                }
            },
            seasonalForecasting: {
                historical: {
                    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
                    sales: [1800000, 3200000, 2800000, 2400000, 2000000, 1800000, 3500000, 3800000, 2200000, 3000000, 2600000, 4200000]
                },
                forecast: {
                    months: ["Jan 26", "Feb 26", "Mar 26", "Apr 26", "May 26", "Jun 26"],
                    predicted: [2100000, 3800000, 3200000, 2600000, 2200000, 1950000],
                    confidence: [0.89, 0.92, 0.85, 0.78, 0.72, 0.68]
                }
            },
            geographicPerformance: {
                outlets: [
                    {name: "Bashundhara City", revenue: 5800000, growth: 12.5, customers: 2340, risk: "low"},
                    {name: "Uttara", revenue: 4200000, growth: 8.2, customers: 1890, risk: "medium"}, 
                    {name: "Bailey Road", revenue: 3800000, growth: 15.8, customers: 1650, risk: "low"},
                    {name: "Sylhet", revenue: 2900000, growth: -5.2, customers: 1120, risk: "high"}
                ]
            },
            priceOptimization: {
                current: [
                    {range: "<1000", volume: 320, revenue: 280000, margin: 25.0, recommendation: "increase", elasticity: -1.2},
                    {range: "1000-2000", volume: 485, revenue: 680000, margin: 32.5, recommendation: "optimal", elasticity: -0.8},
                    {range: "2000-3000", volume: 280, revenue: 720000, margin: 38.2, recommendation: "premium", elasticity: -0.4},
                    {range: ">3000", volume: 165, revenue: 580000, margin: 45.8, recommendation: "luxury", elasticity: -0.2}
                ]
            },
            customerAnalytics: {
                segments: [
                    {name: "VIP Customers", count: 245, revenue: 4200000, ltv: 25000, churnRisk: 0.05},
                    {name: "Regular Customers", count: 1580, revenue: 8900000, ltv: 8500, churnRisk: 0.15},
                    {name: "New Customers", count: 890, revenue: 2800000, ltv: 4200, churnRisk: 0.35},
                    {name: "At-Risk", count: 185, revenue: 650000, ltv: 2100, churnRisk: 0.75}
                ]
            }
        };
        
        this.charts = {};
        this.colors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];
        this.premiumColors = {
            primary: '#00D4FF',
            secondary: '#FFD700',
            success: '#10B981',
            warning: '#F59E0B',
            danger: '#EF4444',
            info: '#8B5CF6'
        };
        
        this.init();
    }

    init() {
        this.showLoadingScreen();
        this.setupEventListeners();
        Chart.register(ChartAnnotation);
        this.configureChartDefaults();
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        const loadingProgress = document.getElementById('loadingProgress');
        const loadingStatus = document.getElementById('loadingStatus');
        
        this.createParticles();
        
        const loadingSteps = [
            { progress: 20, status: 'Loading executive data...' },
            { progress: 40, status: 'Initializing AI analytics...' },
            { progress: 60, status: 'Configuring visualization engine...' },
            { progress: 80, status: 'Preparing real-time feeds...' },
            { progress: 95, status: 'Finalizing dashboard...' },
            { progress: 100, status: 'Dashboard ready!' }
        ];

        let currentStep = 0;
        const loadingInterval = setInterval(() => {
            if (currentStep < loadingSteps.length) {
                const step = loadingSteps[currentStep];
                loadingProgress.style.width = step.progress + '%';
                loadingStatus.textContent = step.status;
                currentStep++;
            } else {
                clearInterval(loadingInterval);
                setTimeout(() => {
                    loadingScreen.classList.add('hidden');
                    document.getElementById('appContainer').classList.add('loaded');
                    this.initializeDashboard();
                }, 800);
            }
        }, 600);
    }

    createParticles() {
        const particlesContainer = document.getElementById('particles');
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 6 + 's';
            particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
            particlesContainer.appendChild(particle);
        }
    }

    setupEventListeners() {
        // Navigation controls
        document.getElementById('refreshBtn').addEventListener('click', () => this.refreshData());
        document.getElementById('exportBtn').addEventListener('click', () => this.exportReport());
        document.getElementById('fullscreenBtn').addEventListener('click', () => this.toggleFullscreen());

        // Product metric selector
        const productMetric = document.getElementById('productMetric');
        if (productMetric) {
            productMetric.addEventListener('change', (e) => this.updateProductChart(e.target.value));
        }

        // Time period buttons
        document.querySelectorAll('.time-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('time-btn--active'));
                e.target.classList.add('time-btn--active');
                this.updateSeasonalChart(e.target.dataset.period);
            });
        });
    }

    configureChartDefaults() {
        Chart.defaults.font.family = "'FKGroteskNeue', 'Geist', 'Inter', sans-serif";
        Chart.defaults.font.size = 12;
        Chart.defaults.color = 'rgba(255, 255, 255, 0.7)';
        Chart.defaults.plugins.legend.labels.color = 'rgba(255, 255, 255, 0.8)';
    }

    initializeDashboard() {
        this.animateKPIs();
        this.initializeCharts();
        this.startRealTimeUpdates();
        this.addInteractionEffects();
    }

    animateKPIs() {
        document.querySelectorAll('[data-value]').forEach(element => {
            const targetValue = parseInt(element.dataset.value);
            const duration = 2000;
            const increment = targetValue / (duration / 16);
            let currentValue = 0;

            const animate = () => {
                currentValue += increment;
                if (currentValue < targetValue) {
                    element.textContent = this.formatNumber(Math.floor(currentValue));
                    requestAnimationFrame(animate);
                } else {
                    element.textContent = this.formatNumber(targetValue);
                }
            };

            setTimeout(animate, Math.random() * 500);
        });
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'k';
        }
        return num.toString();
    }

    initializeCharts() {
        this.createProductAdvancedChart();
        this.createSeasonalForecastChart();
        this.createGeoPerformanceChart();
        this.createPriceOptimizationChart();
        this.createCustomerSegmentChart();
        this.createRevenueSparklines();
    }

    createProductAdvancedChart() {
        const ctx = document.getElementById('productAdvancedChart');
        if (!ctx) return;

        const categories = Object.keys(this.data.advancedProductPerformance.categories);
        const revenues = categories.map(cat => this.data.advancedProductPerformance.categories[cat].revenue);
        const margins = categories.map(cat => this.data.advancedProductPerformance.categories[cat].margin);

        this.charts.productAdvanced = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: categories,
                datasets: [{
                    label: 'Revenue (৳)',
                    data: revenues,
                    backgroundColor: this.colors.slice(0, 4).map(color => color + '80'),
                    borderColor: this.colors.slice(0, 4),
                    borderWidth: 2,
                    borderRadius: 8,
                    yAxisID: 'y'
                }, {
                    label: 'Profit Margin (%)',
                    data: margins,
                    type: 'line',
                    borderColor: this.premiumColors.secondary,
                    backgroundColor: this.premiumColors.secondary + '20',
                    borderWidth: 3,
                    pointBackgroundColor: this.premiumColors.secondary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    tension: 0.4,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1500,
                    easing: 'easeOutCubic'
                },
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: 'rgba(255, 255, 255, 0.8)',
                            usePointStyle: true,
                            padding: 20
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(11, 20, 38, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: this.premiumColors.primary,
                        borderWidth: 1,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => {
                                if (context.datasetIndex === 0) {
                                    return `Revenue: ৳${(context.raw / 1000000).toFixed(1)}M`;
                                } else {
                                    return `Margin: ${context.raw}%`;
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            callback: (value) => '৳' + (value / 1000000).toFixed(1) + 'M'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        grid: {
                            drawOnChartArea: false,
                        },
                        ticks: {
                            callback: (value) => value + '%'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    createSeasonalForecastChart() {
        const ctx = document.getElementById('seasonalForecastChart');
        if (!ctx) return;

        const historicalMonths = this.data.seasonalForecasting.historical.months;
        const historicalSales = this.data.seasonalForecasting.historical.sales;
        const forecastMonths = this.data.seasonalForecasting.forecast.months;
        const forecastSales = this.data.seasonalForecasting.forecast.predicted;

        const allMonths = [...historicalMonths, ...forecastMonths];
        const allSales = [...historicalSales, ...forecastSales];

        this.charts.seasonalForecast = new Chart(ctx, {
            type: 'line',
            data: {
                labels: allMonths,
                datasets: [{
                    label: 'Historical Sales',
                    data: [...historicalSales, ...Array(forecastMonths.length).fill(null)],
                    borderColor: this.premiumColors.primary,
                    backgroundColor: this.premiumColors.primary + '20',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: this.premiumColors.primary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 4
                }, {
                    label: 'Forecast',
                    data: [...Array(historicalMonths.length).fill(null), ...forecastSales],
                    borderColor: this.premiumColors.secondary,
                    backgroundColor: this.premiumColors.secondary + '30',
                    borderWidth: 3,
                    borderDash: [5, 5],
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: this.premiumColors.secondary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 2000,
                    easing: 'easeOutCubic'
                },
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: 'rgba(255, 255, 255, 0.8)',
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(11, 20, 38, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: this.premiumColors.primary,
                        borderWidth: 1,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => {
                                const value = context.raw;
                                const confidence = this.data.seasonalForecasting.forecast.confidence[context.dataIndex - historicalMonths.length];
                                if (confidence) {
                                    return `Forecast: ৳${(value / 1000000).toFixed(1)}M (${(confidence * 100).toFixed(0)}% confidence)`;
                                }
                                return `Sales: ৳${(value / 1000000).toFixed(1)}M`;
                            }
                        }
                    },
                    annotation: {
                        annotations: {
                            line1: {
                                type: 'line',
                                xMin: historicalMonths.length - 0.5,
                                xMax: historicalMonths.length - 0.5,
                                borderColor: 'rgba(255, 255, 255, 0.5)',
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    display: true,
                                    content: 'Forecast Start',
                                    position: 'start'
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            callback: (value) => '৳' + (value / 1000000).toFixed(1) + 'M'
                        }
                    },
                    x: {
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        }
                    }
                }
            }
        });
    }

    createGeoPerformanceChart() {
        const ctx = document.getElementById('geoPerformanceChart');
        if (!ctx) return;

        const outlets = this.data.geographicPerformance.outlets;
        const outletNames = outlets.map(outlet => outlet.name);
        const revenues = outlets.map(outlet => outlet.revenue);
        const growthRates = outlets.map(outlet => outlet.growth);

        this.charts.geoPerformance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: outletNames,
                datasets: [{
                    data: revenues,
                    backgroundColor: outlets.map((outlet, index) => {
                        if (outlet.risk === 'high') return this.premiumColors.danger + '80';
                        if (outlet.risk === 'medium') return this.premiumColors.warning + '80';
                        return this.colors[index] + '80';
                    }),
                    borderColor: outlets.map((outlet, index) => {
                        if (outlet.risk === 'high') return this.premiumColors.danger;
                        if (outlet.risk === 'medium') return this.premiumColors.warning;
                        return this.colors[index];
                    }),
                    borderWidth: 2,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1800,
                    easing: 'easeOutCubic'
                },
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'rgba(255, 255, 255, 0.8)',
                            usePointStyle: true,
                            padding: 15
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(11, 20, 38, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: this.premiumColors.primary,
                        borderWidth: 1,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => {
                                const outlet = outlets[context.dataIndex];
                                return [
                                    `Revenue: ৳${(context.raw / 1000000).toFixed(1)}M`,
                                    `Growth: ${outlet.growth > 0 ? '+' : ''}${outlet.growth}%`,
                                    `Risk Level: ${outlet.risk.toUpperCase()}`
                                ];
                            }
                        }
                    }
                }
            }
        });
    }

    createPriceOptimizationChart() {
        const ctx = document.getElementById('priceOptimizationChart');
        if (!ctx) return;

        const priceData = this.data.priceOptimization.current;
        const ranges = priceData.map(item => item.range);
        const margins = priceData.map(item => item.margin);
        const volumes = priceData.map(item => item.volume);

        this.charts.priceOptimization = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Price Optimization',
                    data: priceData.map((item, index) => ({
                        x: item.margin,
                        y: item.volume,
                        label: item.range,
                        elasticity: item.elasticity
                    })),
                    backgroundColor: priceData.map(item => {
                        if (item.recommendation === 'increase') return this.premiumColors.success + '80';
                        if (item.recommendation === 'luxury') return this.premiumColors.info + '80';
                        return this.premiumColors.primary + '80';
                    }),
                    borderColor: priceData.map(item => {
                        if (item.recommendation === 'increase') return this.premiumColors.success;
                        if (item.recommendation === 'luxury') return this.premiumColors.info;
                        return this.premiumColors.primary;
                    }),
                    borderWidth: 2,
                    pointRadius: 8,
                    pointHoverRadius: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1500,
                    easing: 'easeOutCubic'
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(11, 20, 38, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: this.premiumColors.primary,
                        borderWidth: 1,
                        cornerRadius: 8,
                        callbacks: {
                            title: (context) => {
                                return `Price Range: ${context[0].raw.label}`;
                            },
                            label: (context) => {
                                const point = context.raw;
                                return [
                                    `Margin: ${point.x}%`,
                                    `Volume: ${point.y}`,
                                    `Elasticity: ${point.elasticity}`
                                ];
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        title: {
                            display: true,
                            text: 'Profit Margin (%)',
                            color: 'rgba(255, 255, 255, 0.8)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Volume',
                            color: 'rgba(255, 255, 255, 0.8)'
                        },
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        }
                    }
                }
            }
        });
    }

    createCustomerSegmentChart() {
        const ctx = document.getElementById('customerSegmentChart');
        if (!ctx) return;

        const segments = this.data.customerAnalytics.segments;
        const segmentNames = segments.map(seg => seg.name);
        const revenues = segments.map(seg => seg.revenue);
        const counts = segments.map(seg => seg.count);

        this.charts.customerSegment = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: segmentNames,
                datasets: [{
                    label: 'Revenue (৳)',
                    data: revenues,
                    backgroundColor: [
                        this.premiumColors.info + '80',
                        this.premiumColors.success + '80',
                        this.premiumColors.primary + '80',
                        this.premiumColors.danger + '80'
                    ],
                    borderColor: [
                        this.premiumColors.info,
                        this.premiumColors.success,
                        this.premiumColors.primary,
                        this.premiumColors.danger
                    ],
                    borderWidth: 2,
                    borderRadius: 8,
                    yAxisID: 'y'
                }, {
                    label: 'Customer Count',
                    data: counts,
                    type: 'line',
                    borderColor: this.premiumColors.secondary,
                    backgroundColor: 'transparent',
                    borderWidth: 3,
                    pointBackgroundColor: this.premiumColors.secondary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    tension: 0.4,
                    yAxisID: 'y1'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {
                    duration: 1600,
                    easing: 'easeOutCubic'
                },
                interaction: {
                    mode: 'index',
                    intersect: false,
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: {
                            color: 'rgba(255, 255, 255, 0.8)',
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(11, 20, 38, 0.9)',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: this.premiumColors.primary,
                        borderWidth: 1,
                        cornerRadius: 8,
                        callbacks: {
                            label: (context) => {
                                const segment = segments[context.dataIndex];
                                if (context.datasetIndex === 0) {
                                    return [
                                        `Revenue: ৳${(context.raw / 1000000).toFixed(1)}M`,
                                        `LTV: ৳${(segment.ltv / 1000).toFixed(0)}k`,
                                        `Churn Risk: ${(segment.churnRisk * 100).toFixed(0)}%`
                                    ];
                                } else {
                                    return `Customers: ${context.raw}`;
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        grid: {
                            color: 'rgba(255, 255, 255, 0.1)'
                        },
                        ticks: {
                            callback: (value) => '৳' + (value / 1000000).toFixed(1) + 'M'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        grid: {
                            drawOnChartArea: false,
                        },
                        ticks: {
                            callback: (value) => value.toLocaleString()
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    createRevenueSparklines() {
        const sparklineData = this.data.executiveKpis.totalRevenue.sparkline;
        const sparklines = document.querySelectorAll('.kpi-sparkline');
        
        sparklines.forEach((sparkline, index) => {
            const canvas = document.createElement('canvas');
            canvas.width = sparkline.offsetWidth;
            canvas.height = sparkline.offsetHeight;
            sparkline.appendChild(canvas);

            const ctx = canvas.getContext('2d');
            const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
            gradient.addColorStop(0, this.premiumColors.primary + '80');
            gradient.addColorStop(1, this.premiumColors.primary + '20');

            new Chart(ctx, {
                type: 'line',
                data: {
                    labels: sparklineData.map((_, i) => i),
                    datasets: [{
                        data: sparklineData,
                        borderColor: this.premiumColors.primary,
                        backgroundColor: gradient,
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 0
                    }]
                },
                options: {
                    responsive: false,
                    maintainAspectRatio: false,
                    animation: {
                        duration: 2000,
                        easing: 'easeOutCubic'
                    },
                    plugins: {
                        legend: { display: false },
                        tooltip: { enabled: false }
                    },
                    scales: {
                        x: { display: false },
                        y: { display: false }
                    },
                    elements: {
                        point: { radius: 0 }
                    }
                }
            });
        });
    }

    startRealTimeUpdates() {
        const dataFeed = document.getElementById('dataFeed');
        const feedMessages = [
            { type: 'positive', message: 'New VIP customer acquired - LTV: ৳18,500', icon: '👑' },
            { type: 'neutral', message: 'Inventory update: Saree collection restocked', icon: '📦' },
            { type: 'positive', message: 'Bashundhara outlet exceeded daily target by 15%', icon: '🎯' },
            { type: 'warning', message: 'Price optimization alert: Luxury segment analysis', icon: '⚠️' },
            { type: 'positive', message: 'Social media engagement up 23% this week', icon: '📱' },
            { type: 'info', message: 'AI prediction: Valentine demand surge incoming', icon: '🤖' },
            { type: 'positive', message: 'Customer satisfaction score improved to 4.7/5', icon: '⭐' }
        ];

        let messageIndex = 1;
        
        setInterval(() => {
            if (messageIndex < feedMessages.length) {
                const message = feedMessages[messageIndex];
                const currentTime = new Date().toLocaleTimeString('en-US', { hour12: false });
                
                const feedItem = document.createElement('div');
                feedItem.className = 'feed-item';
                feedItem.innerHTML = `
                    <span class="feed-time">${currentTime}</span>
                    <span class="feed-message">${message.icon} ${message.message}</span>
                    <span class="feed-type feed-type--${message.type}">${message.type}</span>
                `;
                
                dataFeed.insertBefore(feedItem, dataFeed.firstChild);
                
                // Remove old items to prevent overflow
                if (dataFeed.children.length > 5) {
                    dataFeed.removeChild(dataFeed.lastChild);
                }
                
                messageIndex++;
                if (messageIndex >= feedMessages.length) messageIndex = 0;
            }
        }, 8000);
    }

    addInteractionEffects() {
        // Add hover effects to KPI cards
        document.querySelectorAll('.kpi-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Add chart hover effects
        document.querySelectorAll('.chart-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.boxShadow = '0 30px 60px rgba(0, 212, 255, 0.2)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.boxShadow = '0 25px 50px rgba(0, 0, 0, 0.3)';
            });
        });
    }

    updateProductChart(metric) {
        // This would update the chart based on the selected metric
        console.log(`Updating product chart to show: ${metric}`);
    }

    updateSeasonalChart(period) {
        console.log(`Updating seasonal chart for period: ${period}`);
    }

    refreshData() {
        const refreshBtn = document.getElementById('refreshBtn');
        const originalText = refreshBtn.innerHTML;
        
        refreshBtn.innerHTML = '<span class="btn-icon">⏳</span><span class="btn-text">Refreshing...</span>';
        refreshBtn.disabled = true;
        
        setTimeout(() => {
            refreshBtn.innerHTML = originalText;
            refreshBtn.disabled = false;
            this.showNotification('Data refreshed successfully!', 'success');
        }, 2000);
    }

    exportReport() {
        this.showNotification('Exporting report...', 'info');
        
        // Simulate export process
        setTimeout(() => {
            const reportData = {
                timestamp: new Date().toISOString(),
                kpis: this.data.executiveKpis,
                insights: 'Premium Business Intelligence Report Generated'
            };
            
            const dataStr = JSON.stringify(reportData, null, 2);
            const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
            
            const exportFileDefaultName = `shordindu-analytics-${new Date().toISOString().split('T')[0]}.json`;
            
            const linkElement = document.createElement('a');
            linkElement.setAttribute('href', dataUri);
            linkElement.setAttribute('download', exportFileDefaultName);
            linkElement.click();
            
            this.showNotification('Report exported successfully!', 'success');
        }, 1500);
    }

    toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().then(() => {
                this.showNotification('Entered presentation mode', 'info');
            });
        } else {
            document.exitFullscreen().then(() => {
                this.showNotification('Exited presentation mode', 'info');
            });
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: rgba(11, 20, 38, 0.95);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(0, 212, 255, 0.3);
            border-radius: 8px;
            padding: 1rem 1.5rem;
            color: white;
            font-size: 0.9rem;
            font-weight: 500;
            z-index: 1000;
            animation: slideInFromRight 0.3s ease;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutToRight 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ShordinduAnalytics();
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInFromRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutToRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);