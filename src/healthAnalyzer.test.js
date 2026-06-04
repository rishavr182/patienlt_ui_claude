import { categorizeHealth } from './healthAnalyzer';

describe('Health Categorization Tests', () => {

  // ============ HEALTHY CASES ============
  describe('Healthy Status Cases', () => {
    test('should return HEALTHY status with all normal values', () => {
      const result = categorizeHealth(22, 110, 70, 95);
      expect(result.status).toBe('HEALTHY');
      expect(result.details).toContain('Healthy Weight');
      expect(result.details).toContain('Normal BP');
      expect(result.details).toContain('Normal Glucose');
    });

    test('should return HEALTHY with minimum normal values', () => {
      const result = categorizeHealth(18.5, 110, 70, 70);
      expect(result.status).toBe('HEALTHY');
      expect(result.details).toContain('Healthy Weight');
    });

    test('should return HEALTHY with maximum normal values', () => {
      const result = categorizeHealth(24.9, 119, 79, 99);
      expect(result.status).toBe('HEALTHY');
      expect(result.details).toContain('Healthy Weight');
      expect(result.details).toContain('Normal BP');
      expect(result.details).toContain('Normal Glucose');
    });
  });

  // ============ BMI CATEGORIZATION ============
  describe('BMI Categorization', () => {
    test('should categorize BMI < 18.5 as Underweight', () => {
      const result = categorizeHealth(17.5, 110, 70, 95);
      expect(result.details).toContain('Underweight');
    });

    test('should categorize BMI 18.5-24.9 as Healthy Weight', () => {
      const result = categorizeHealth(21, 110, 70, 95);
      expect(result.details).toContain('Healthy Weight');
    });

    test('should categorize BMI 25-29.9 as Overweight', () => {
      const result = categorizeHealth(27, 110, 70, 95);
      expect(result.details).toContain('Overweight');
    });

    test('should categorize BMI >= 30 as Obese', () => {
      const result = categorizeHealth(32, 110, 70, 95);
      expect(result.details).toContain('Obese');
    });

    test('should handle edge case BMI = 25 (Overweight boundary)', () => {
      const result = categorizeHealth(25, 110, 70, 95);
      expect(result.details).toContain('Overweight');
    });

    test('should handle edge case BMI = 30 (Obese boundary)', () => {
      const result = categorizeHealth(30, 110, 70, 95);
      expect(result.details).toContain('Obese');
    });
  });

  // ============ BLOOD PRESSURE CATEGORIZATION ============
  describe('Blood Pressure Categorization', () => {
    test('should categorize normal BP (systolic < 120, diastolic < 80)', () => {
      const result = categorizeHealth(22, 119, 79, 95);
      expect(result.details).toContain('Normal BP');
      expect(result.status).toBe('HEALTHY');
    });

    test('should categorize elevated BP (systolic 120-129, diastolic < 80)', () => {
      const result = categorizeHealth(22, 125, 79, 95);
      expect(result.details).toContain('Elevated BP');
      expect(result.status).toBe('RISK');
    });

    test('should categorize Stage 1 Hypertension (systolic 130-139 or diastolic 80-89)', () => {
      const result = categorizeHealth(22, 135, 85, 95);
      expect(result.details).toContain('Stage 1 Hypertension');
      expect(result.status).toBe('RISK');
    });

    test('should categorize Stage 2 Hypertension (systolic >= 140 or diastolic >= 90)', () => {
      const result = categorizeHealth(22, 150, 95, 95);
      expect(result.details).toContain('Stage 2 Hypertension');
      expect(result.status).toBe('CRITICAL');
    });

    test('should return RISK for Stage 1 Hypertension with systolic only', () => {
      const result = categorizeHealth(22, 135, 70, 95);
      expect(result.details).toContain('Stage 1 Hypertension');
      expect(result.status).toBe('RISK');
    });

    test('should return CRITICAL for Stage 2 Hypertension with only high systolic', () => {
      const result = categorizeHealth(22, 140, 70, 95);
      expect(result.details).toContain('Stage 2 Hypertension');
      expect(result.status).toBe('CRITICAL');
    });

    test('should return CRITICAL for Stage 2 Hypertension with only high diastolic', () => {
      const result = categorizeHealth(22, 110, 90, 95);
      expect(result.details).toContain('Stage 2 Hypertension');
      expect(result.status).toBe('CRITICAL');
    });
  });

  // ============ GLUCOSE CATEGORIZATION ============
  describe('Glucose Categorization', () => {
    test('should categorize glucose < 70 as Low Blood Sugar (CRITICAL)', () => {
      const result = categorizeHealth(22, 110, 70, 65);
      expect(result.details).toContain('Low Blood Sugar');
      expect(result.status).toBe('CRITICAL');
    });

    test('should categorize glucose 70-99 as Normal Glucose', () => {
      const result = categorizeHealth(22, 110, 70, 85);
      expect(result.details).toContain('Normal Glucose');
    });

    test('should categorize glucose 100-125 as Prediabetes (RISK)', () => {
      const result = categorizeHealth(22, 110, 70, 115);
      expect(result.details).toContain('Prediabetes');
      expect(result.status).toBe('RISK');
    });

    test('should categorize glucose >= 126 as Diabetes (CRITICAL)', () => {
      const result = categorizeHealth(22, 110, 70, 150);
      expect(result.details).toContain('Diabetes');
      expect(result.status).toBe('CRITICAL');
    });

    test('should handle edge case glucose = 70 (Normal boundary)', () => {
      const result = categorizeHealth(22, 110, 70, 70);
      expect(result.details).toContain('Normal Glucose');
    });

    test('should handle edge case glucose = 100 (Prediabetes boundary)', () => {
      const result = categorizeHealth(22, 110, 70, 100);
      expect(result.details).toContain('Prediabetes');
    });

    test('should handle edge case glucose = 126 (Diabetes boundary)', () => {
      const result = categorizeHealth(22, 110, 70, 126);
      expect(result.details).toContain('Diabetes');
    });
  });

  // ============ COMBINED STATUS LOGIC ============
  describe('Combined Status Logic', () => {
    test('should return CRITICAL when glucose is low even with other normal values', () => {
      const result = categorizeHealth(22, 110, 70, 65);
      expect(result.status).toBe('CRITICAL');
    });

    test('should return CRITICAL when BP is Stage 2 even with other normal values', () => {
      const result = categorizeHealth(22, 150, 95, 95);
      expect(result.status).toBe('CRITICAL');
    });

    test('should return CRITICAL when both BP and glucose are critical', () => {
      const result = categorizeHealth(22, 150, 95, 150);
      expect(result.status).toBe('CRITICAL');
      expect(result.details).toContain('Stage 2 Hypertension');
      expect(result.details).toContain('Diabetes');
    });

    test('should return RISK when elevated BP with normal glucose', () => {
      const result = categorizeHealth(22, 125, 79, 95);
      expect(result.status).toBe('RISK');
    });

    test('should return RISK when prediabetes with normal BP', () => {
      const result = categorizeHealth(22, 110, 70, 115);
      expect(result.status).toBe('RISK');
    });

    test('should return RISK when Stage 1 Hypertension with normal glucose', () => {
      const result = categorizeHealth(22, 135, 85, 95);
      expect(result.status).toBe('RISK');
    });

    test('should return RISK when overweight with multiple risk factors', () => {
      const result = categorizeHealth(27, 125, 79, 115);
      expect(result.status).toBe('RISK');
      expect(result.details).toContain('Overweight');
      expect(result.details).toContain('Elevated BP');
      expect(result.details).toContain('Prediabetes');
    });

    test('should maintain HEALTHY status when all metrics are optimal', () => {
      const result = categorizeHealth(20, 110, 70, 80);
      expect(result.status).toBe('HEALTHY');
      expect(result.details.length).toBe(3);
    });
  });

  // ============ EDGE CASES & EXTREMES ============
  describe('Edge Cases and Extreme Values', () => {
    test('should handle very low BMI', () => {
      const result = categorizeHealth(15, 110, 70, 95);
      expect(result.details).toContain('Underweight');
    });

    test('should handle very high BMI', () => {
      const result = categorizeHealth(45, 110, 70, 95);
      expect(result.details).toContain('Obese');
    });

    test('should handle very high blood pressure', () => {
      const result = categorizeHealth(22, 200, 120, 95);
      expect(result.details).toContain('Stage 2 Hypertension');
      expect(result.status).toBe('CRITICAL');
    });

    test('should handle very high glucose', () => {
      const result = categorizeHealth(22, 110, 70, 300);
      expect(result.details).toContain('Diabetes');
      expect(result.status).toBe('CRITICAL');
    });

    test('should handle very low glucose', () => {
      const result = categorizeHealth(22, 110, 70, 40);
      expect(result.details).toContain('Low Blood Sugar');
      expect(result.status).toBe('CRITICAL');
    });

    test('should handle decimal BMI values', () => {
      const result = categorizeHealth(24.75, 110, 70, 95);
      expect(result.details).toContain('Healthy Weight');
    });

    test('should handle all critical values simultaneously', () => {
      const result = categorizeHealth(40, 180, 110, 250);
      expect(result.status).toBe('CRITICAL');
      expect(result.details).toContain('Obese');
      expect(result.details).toContain('Stage 2 Hypertension');
      expect(result.details).toContain('Diabetes');
    });
  });

  // ============ RESPONSE FORMAT ============
  describe('Response Format', () => {
    test('should always return an object with status and details', () => {
      const result = categorizeHealth(22, 110, 70, 95);
      expect(result).toHaveProperty('status');
      expect(result).toHaveProperty('details');
    });

    test('should always return status as one of HEALTHY, RISK, or CRITICAL', () => {
      const validStatuses = ['HEALTHY', 'RISK', 'CRITICAL'];
      const result = categorizeHealth(22, 110, 70, 95);
      expect(validStatuses).toContain(result.status);
    });

    test('should always return details as an array', () => {
      const result = categorizeHealth(22, 110, 70, 95);
      expect(Array.isArray(result.details)).toBe(true);
    });

    test('should always return exactly 3 details (BMI, BP, Glucose)', () => {
      const result = categorizeHealth(22, 110, 70, 95);
      expect(result.details.length).toBe(3);
    });

    test('should include all metric assessments in details', () => {
      const result = categorizeHealth(22, 110, 70, 95);
      const bmiCategories = ['Underweight', 'Healthy Weight', 'Overweight', 'Obese'];
      const bpCategories = ['Normal BP', 'Elevated BP', 'Stage 1 Hypertension', 'Stage 2 Hypertension'];
      const glucoseCategories = ['Low Blood Sugar', 'Normal Glucose', 'Prediabetes', 'Diabetes'];

      const hasBMI = result.details.some(d => bmiCategories.includes(d));
      const hasBP = result.details.some(d => bpCategories.includes(d));
      const hasGlucose = result.details.some(d => glucoseCategories.includes(d));

      expect(hasBMI && hasBP && hasGlucose).toBe(true);
    });
  });
});
