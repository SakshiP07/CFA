import React from 'react';
import './FullnessGauge.css';

const FullnessGauge = ({ percentage }) => {
  // Percentage is "Filled" / "Occupancy"

  const getGaugeColor = (filled) => {
    if (filled >= 90) return 'danger'; // Red - Critical
    if (filled >= 45) return 'warning'; // Yellow - Warning
    return 'success'; // Green - Open
  };

  const color = getGaugeColor(percentage);
  const width = Math.min(100, Math.max(0, percentage));

  return (
    <div className={`fullness-gauge ${percentage >= 100 ? 'is-full' : ''}`}>
      <div className="gauge-labels">
        <span className="gauge-label">Occupied</span>
        <span className={`gauge-percentage ${color}`}>{percentage}%</span>
      </div>
      <div className="gauge-track">
        <div
          className={`gauge-fill ${color}`}
          style={{ width: `${width}%` }}
          aria-valuenow={width}
          aria-valuemin="0"
          aria-valuemax="100"
        ></div>
      </div>
    </div>
  );
};

export default FullnessGauge;
