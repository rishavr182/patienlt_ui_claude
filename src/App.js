import React, { useState } from 'react';
import './App.css';

function App() {
  const [bmi, setBmi] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');
  const [glucose, setGlucose] = useState('');
  const [result, setResult] = useState(null);

  const categorizeHealth = (bmiVal, systolicVal, diastolicVal, glucoseVal) => {
    const categories = [];
    let overallStatus = 'HEALTHY';

    // BMI categorization
    if (bmiVal < 18.5) categories.push('Underweight');
    else if (bmiVal < 25) categories.push('Healthy Weight');
    else if (bmiVal < 30) categories.push('Overweight');
    else categories.push('Obese');

    // Blood Pressure categorization
    if (systolicVal < 120 && diastolicVal < 80) {
      categories.push('Normal BP');
    } else if (systolicVal < 130 && diastolicVal < 80) {
      categories.push('Elevated BP');
      if (overallStatus === 'HEALTHY') overallStatus = 'RISK';
    } else if (systolicVal < 140 || diastolicVal < 90) {
      categories.push('Stage 1 Hypertension');
      overallStatus = 'RISK';
    } else {
      categories.push('Stage 2 Hypertension');
      overallStatus = 'CRITICAL';
    }

    // Glucose categorization
    if (glucoseVal < 70) {
      categories.push('Low Blood Sugar');
      overallStatus = 'CRITICAL';
    } else if (glucoseVal < 100) {
      categories.push('Normal Glucose');
    } else if (glucoseVal < 126) {
      categories.push('Prediabetes');
      if (overallStatus === 'HEALTHY') overallStatus = 'RISK';
    } else {
      categories.push('Diabetes');
      overallStatus = 'CRITICAL';
    }

    return { status: overallStatus, details: categories };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bmiVal = parseFloat(bmi);
    const systolicVal = parseFloat(systolic);
    const diastolicVal = parseFloat(diastolic);
    const glucoseVal = parseFloat(glucose);

    if (isNaN(bmiVal) || isNaN(systolicVal) || isNaN(diastolicVal) || isNaN(glucoseVal)) {
      alert('Please enter valid numbers for all fields');
      return;
    }

    const analysis = categorizeHealth(bmiVal, systolicVal, diastolicVal, glucoseVal);
    setResult(analysis);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'HEALTHY':
        return '#10b981';
      case 'RISK':
        return '#f59e0b';
      case 'CRITICAL':
        return '#ef4444';
      default:
        return '#6b7280';
    }
  };

  const handleReset = () => {
    setBmi('');
    setSystolic('');
    setDiastolic('');
    setGlucose('');
    setResult(null);
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>Patient Health Analyzer</h1>
        <p>Enter patient vitals to analyze health status</p>
      </div>

      <div className="content-wrapper">
        <form onSubmit={handleSubmit} className="form-section">
          <div className="form-group">
            <label>BMI (Body Mass Index)</label>
            <input
              type="number"
              step="0.1"
              placeholder="e.g., 25.5"
              value={bmi}
              onChange={(e) => setBmi(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Systolic Blood Pressure (mmHg)</label>
            <input
              type="number"
              placeholder="e.g., 120"
              value={systolic}
              onChange={(e) => setSystolic(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Diastolic Blood Pressure (mmHg)</label>
            <input
              type="number"
              placeholder="e.g., 80"
              value={diastolic}
              onChange={(e) => setDiastolic(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Glucose Level (mg/dL)</label>
            <input
              type="number"
              placeholder="e.g., 100"
              value={glucose}
              onChange={(e) => setGlucose(e.target.value)}
            />
          </div>

          <div className="button-group">
            <button type="submit" className="btn-submit">Analyze Health</button>
            <button type="button" onClick={handleReset} className="btn-reset">Reset</button>
          </div>
        </form>

        {result && (
          <div className="dashboard-section">
            <div className={`status-card ${result.status.toLowerCase()}`}
              style={{ borderColor: getStatusColor(result.status) }}>
              <div className="status-indicator" style={{ backgroundColor: getStatusColor(result.status) }}>
                {result.status}
              </div>
              <div className="details">
                <h3>Health Assessment</h3>
                <ul>
                  {result.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
