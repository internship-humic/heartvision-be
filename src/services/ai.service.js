/**
 * AI Service — PLACEHOLDER
 *
 * Returns realistic dummy prediction results matching the UI expectations.
 * To integrate a real AI model, set AI_SERVICE_URL in .env and update
 * the analyzeXray() method to call the external prediction API.
 */

class AIService {
  /**
   * Analyze an X-ray image and return prediction results.
   * Currently returns placeholder data.
   *
   * @param {string} imagePath - Path to the uploaded X-ray image
   * @returns {Promise<object>} Prediction results
   */
  async analyzeXray(imagePath) {
    // Simulate AI processing delay (300–800ms)
    const delay = Math.floor(Math.random() * 500) + 300;
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Randomly choose a prediction scenario for realistic demo data
    const scenarios = [
      {
        prediction: 'Normal',
        confidence: 0.95,
        details: {
          ctrRatio: 0.45,
          ctrStatus: 'Normal',
          heartSize: 'Standard',
          calcification: 'Non-detected',
          pleuralEffusion: 'Negative',
          noduleDetection: 'None',
          cardiacContour: 'Normal',
          lungFieldCongestion: 'Normal',
          aiInsight:
            'Cardiothoracic ratio is within normal limits (0.45). No significant cardiac enlargement detected. Lung fields appear clear with no signs of congestion or effusion. Cardiac silhouette demonstrates normal contour and morphology.',
        },
      },
      {
        prediction: 'Borderline',
        confidence: 0.82,
        details: {
          ctrRatio: 0.52,
          ctrStatus: 'Borderline',
          heartSize: 'Standard',
          calcification: 'Non-detected',
          pleuralEffusion: 'Negative',
          noduleDetection: 'None',
          cardiacContour: 'Normal',
          lungFieldCongestion: 'Mild',
          aiInsight:
            'Cardiothoracic ratio is borderline elevated (0.52). While cardiac silhouette appears within upper limits of normal, mild pulmonary congestion is noted. Recommend clinical correlation and follow-up imaging.',
        },
      },
      {
        prediction: 'Attention Required',
        confidence: 0.88,
        details: {
          ctrRatio: 0.61,
          ctrStatus: 'High',
          heartSize: 'Enlarged',
          calcification: 'Detected',
          pleuralEffusion: 'Positive',
          noduleDetection: 'None',
          cardiacContour: 'Abnormal',
          lungFieldCongestion: 'Moderate',
          aiInsight:
            'Cardiothoracic ratio is significantly elevated (0.61), indicating cardiomegaly. Abnormal cardiac contour with left ventricular prominence. Bilateral pleural effusion detected. Aortic calcification present. Immediate clinical evaluation recommended.',
        },
      },
    ];

    // Pick a random scenario (weighted: 50% Normal, 30% Borderline, 20% Attention Required)
    const rand = Math.random();
    let scenario;
    if (rand < 0.5) {
      scenario = scenarios[0];
    } else if (rand < 0.8) {
      scenario = scenarios[1];
    } else {
      scenario = scenarios[2];
    }

    return {
      predictionLabel: scenario.prediction,
      confidenceScore: scenario.confidence,
      modelVersion: 'placeholder-v1',
      ctrRatio: scenario.details.ctrRatio,
      ctrStatus: scenario.details.ctrStatus,
      heartSize: scenario.details.heartSize,
      calcification: scenario.details.calcification,
      pleuralEffusion: scenario.details.pleuralEffusion,
      noduleDetection: scenario.details.noduleDetection,
      cardiacContour: scenario.details.cardiacContour,
      lungFieldCongestion: scenario.details.lungFieldCongestion,
      aiInsight: scenario.details.aiInsight,
    };
  }
}

module.exports = new AIService();
