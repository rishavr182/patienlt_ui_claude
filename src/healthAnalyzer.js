export const categorizeHealth = (bmi, systolic, diastolic, glucose) => {
  const categories = [];
  let overallStatus = 'HEALTHY';

  // BMI categorization
  if (bmi < 18.5) categories.push('Underweight');
  else if (bmi < 25) categories.push('Healthy Weight');
  else if (bmi < 30) categories.push('Overweight');
  else categories.push('Obese');

  // Blood Pressure categorization
  if (systolic < 120 && diastolic < 80) {
    categories.push('Normal BP');
  } else if (systolic < 130 && diastolic < 80) {
    categories.push('Elevated BP');
    if (overallStatus === 'HEALTHY') overallStatus = 'RISK';
  } else if ((systolic >= 130 && systolic < 140) || (diastolic >= 80 && diastolic < 90)) {
    categories.push('Stage 1 Hypertension');
    overallStatus = 'RISK';
  } else if (systolic >= 140 || diastolic >= 90) {
    categories.push('Stage 2 Hypertension');
    overallStatus = 'CRITICAL';
  }

  // Glucose categorization
  if (glucose < 70) {
    categories.push('Low Blood Sugar');
    overallStatus = 'CRITICAL';
  } else if (glucose < 100) {
    categories.push('Normal Glucose');
  } else if (glucose < 126) {
    categories.push('Prediabetes');
    if (overallStatus === 'HEALTHY') overallStatus = 'RISK';
  } else {
    categories.push('Diabetes');
    overallStatus = 'CRITICAL';
  }

  return { status: overallStatus, details: categories };
};
