import { Chart, registerables } from 'chart.js';

// Register all the components needed for Chart.js
Chart.register(...registerables);

export default Chart;