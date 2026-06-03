'use strict';

const { v4: uuidv4 } = require('uuid');

// Must match UUIDs from users seeder
const DOCTOR_1_ID = '33333333-3333-3333-3333-333333333333';
const DOCTOR_2_ID = '44444444-4444-4444-4444-444444444444';
const DOCTOR_3_ID = '55555555-5555-5555-5555-555555555555';

// Doctor profile UUIDs (for referencing in schedules seeder)
const PROFILE_1_ID = 'aaaa1111-1111-1111-1111-111111111111';
const PROFILE_2_ID = 'aaaa2222-2222-2222-2222-222222222222';
const PROFILE_3_ID = 'aaaa3333-3333-3333-3333-333333333333';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('doctor_profiles', [
      {
        id: PROFILE_1_ID,
        user_id: DOCTOR_1_ID,
        sip_number: 'SIP-2024-001',
        subspecialist: 'Interventional Cardiology',
        experience_years: 15,
        about:
          'Experienced cardiologist specializing in interventional cardiology with over 15 years of clinical practice. Focused on minimally invasive cardiac procedures and advanced diagnostic imaging interpretation.',
        profile_photo: null,
        is_verified: true,
        is_online: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: PROFILE_2_ID,
        user_id: DOCTOR_2_ID,
        sip_number: 'SIP-2024-002',
        subspecialist: 'Cardiac Electrophysiology',
        experience_years: 20,
        about:
          'Senior cardiac electrophysiologist with expertise in arrhythmia management and cardiac rhythm analysis. Published researcher in cardiac imaging and AI-assisted diagnostics.',
        profile_photo: null,
        is_verified: true,
        is_online: false,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: PROFILE_3_ID,
        user_id: DOCTOR_3_ID,
        sip_number: 'SIP-2024-003',
        subspecialist: 'Pediatric Cardiology',
        experience_years: 10,
        about:
          'Dedicated pediatric cardiologist with 10 years of experience in congenital heart disease detection and management. Passionate about early cardiac screening in children.',
        profile_photo: null,
        is_verified: true,
        is_online: true,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('doctor_profiles', null, {});
  },
};
