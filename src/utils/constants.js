const ROLES = {
  PATIENT: 'patient',
  DOCTOR: 'doctor',
};

const USER_STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
};

const PREDICTION_STATUS = {
  PENDING_AI: 'pending_ai',
  PENDING_DOCTOR: 'pending_doctor',
  PENDING_NOTES: 'pending_notes',
  WAITING_VERIFICATION: 'waiting_verification',
  VERIFIED: 'verified',
};

const PREDICTION_LABELS = {
  NORMAL: 'Normal',
  BORDERLINE: 'Borderline',
  ATTENTION_REQUIRED: 'Attention Required',
};

const CTR_STATUS = {
  NORMAL: 'Normal',
  BORDERLINE: 'Borderline',
  HIGH: 'High',
};

module.exports = {
  ROLES,
  USER_STATUS,
  PREDICTION_STATUS,
  PREDICTION_LABELS,
  CTR_STATUS,
};
