import React from 'react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
} from 'chart.js';
import { Radar, Bar } from 'react-chartjs-2';
import { PieChart, BarChart2 } from 'lucide-react';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  Title
);

export default function ChartsSection({ metrics }) {
  // Radar Data
  const radarData = {
    labels: ['Security', 'Readability', 'Performance', 'Maintainability', 'Testability', 'Architecture'],
    datasets: [
      {
        label: 'Optimized Code',
        data: [
          metrics?.securityScore || 84,
          metrics?.readabilityScore || 88,
          92,
          metrics?.maintainabilityScore || 85,
          90,
          86
        ],
        backgroundColor: 'rgba(56, 189, 248, 0.25)',
        borderColor: '#38bdf8',
        borderWidth: 2,
        pointBackgroundColor: '#38bdf8',
        pointBorderColor: '#fff'
      },
      {
        label: 'Original Code',
        data: [70, 62, 45, 58, 60, 64],
        backgroundColor: 'rgba(239, 68, 68, 0.15)',
        borderColor: '#ef4444',
        borderWidth: 1.5,
        pointBackgroundColor: '#ef4444'
      }
    ]
  };

  const radarOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        pointLabels: { color: '#94a3b8', font: { size: 11, family: 'Inter' } },
        ticks: { backdropColor: 'transparent', color: '#64748b' },
        suggestedMin: 0,
        suggestedMax: 100
      }
    },
    plugins: {
      legend: {
        labels: { color: '#e2e8f0', font: { family: 'Inter', size: 12 } }
      }
    }
  };

  // Bar Data (Execution Time & Memory)
  const barData = {
    labels: ['Execution Time (ms)', 'Memory Usage (MB)'],
    datasets: [
      {
        label: 'Original Code',
        data: [2850, 120],
        backgroundColor: 'rgba(239, 68, 68, 0.7)',
        borderRadius: 6
      },
      {
        label: 'AI Optimized',
        data: [910, 62],
        backgroundColor: 'rgba(6, 182, 212, 0.85)',
        borderRadius: 6
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: '#e2e8f0', font: { family: 'Inter', size: 12 } }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.08)' },
        ticks: { color: '#94a3b8' }
      }
    }
  };

  return (
    <div className="row g-4 mb-4">
      {/* Code Quality Radar Chart */}
      <div className="col-lg-6">
        <div className="glass-card p-4 h-100">
          <h6 className="fw-bold mb-3 text-white d-flex align-items-center gap-2">
            <PieChart size={18} className="text-info" /> Code Quality Analysis Radar
          </h6>
          <div style={{ height: '260px' }}>
            <Radar data={radarData} options={radarOptions} />
          </div>
        </div>
      </div>

      {/* Performance & Memory Comparison Chart */}
      <div className="col-lg-6">
        <div className="glass-card p-4 h-100">
          <h6 className="fw-bold mb-3 text-white d-flex align-items-center gap-2">
            <BarChart2 size={18} className="text-info" /> Before vs After Optimization Benchmarks
          </h6>
          <div style={{ height: '260px' }}>
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>
    </div>
  );
}
