# Patient Health Analyzer

A React-based UI application that analyzes patient health metrics and categorizes patients as healthy, at-risk, or critical.

## Features

- **Health Analysis**: Input patient vitals to get instant health categorization
- **Metrics Tracked**:
  - BMI (Body Mass Index)
  - Blood Pressure (Systolic and Diastolic)
  - Glucose Level

- **Health Categories**:
  - **HEALTHY**: Patient has normal readings across all metrics
  - **RISK**: Patient has some elevated metrics that need monitoring
  - **CRITICAL**: Patient has severe readings requiring immediate attention

## Health Assessment Logic

### BMI Classification
- Underweight: BMI < 18.5
- Healthy Weight: BMI 18.5-24.9
- Overweight: BMI 25-29.9
- Obese: BMI ≥ 30

### Blood Pressure Classification
- Normal: Systolic < 120 AND Diastolic < 80
- Elevated: Systolic 120-129 AND Diastolic < 80
- Stage 1 Hypertension: Systolic 130-139 OR Diastolic 80-89
- Stage 2 Hypertension: Systolic ≥ 140 OR Diastolic ≥ 90

### Glucose Classification
- Low: < 70 mg/dL (Critical)
- Normal: 70-99 mg/dL
- Prediabetes: 100-125 mg/dL
- Diabetes: ≥ 126 mg/dL

## Installation

```bash
cd patient-health-analyzer
npm install
```

## Running the Application

```bash
npm start
```

The application will open at `http://localhost:3000`

## Usage

1. Enter the patient's BMI value
2. Enter systolic and diastolic blood pressure readings
3. Enter glucose level in mg/dL
4. Click "Analyze Health" to get the assessment
5. View the dashboard showing overall health status and detailed assessment

## Build for Production

```bash
npm run build
```

## Technology Stack

- React 18
- CSS3 with responsive design
- No external dependencies required

## Dashboard Display

- **Color-coded status**: Green (Healthy), Amber (Risk), Red (Critical)
- **Detailed breakdown**: Individual assessments for each metric
- **Easy reset**: Clear all inputs with the Reset button
