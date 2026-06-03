'use strict';

const { v4: uuidv4 } = require('uuid');

// Must match profile IDs from doctor profiles seeder
const PROFILE_1_ID = 'aaaa1111-1111-1111-1111-111111111111';
const PROFILE_2_ID = 'aaaa2222-2222-2222-2222-222222222222';
const PROFILE_3_ID = 'aaaa3333-3333-3333-3333-333333333333';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('doctor_schedules', [
      // Dr. Siti Aminah — Monday to Friday
      {
        id: uuidv4(),
        doctor_id: PROFILE_1_ID,
        start_date: '2026-01-01',
        end_date: '2026-12-31',
        start_time: '08:00',
        end_time: '16:00',
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Dr. Ahmad Rizki — Monday to Thursday
      {
        id: uuidv4(),
        doctor_id: PROFILE_2_ID,
        start_date: '2026-01-01',
        end_date: '2026-12-31',
        start_time: '09:00',
        end_time: '17:00',
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Dr. Maya Putri — Monday to Saturday
      {
        id: uuidv4(),
        doctor_id: PROFILE_3_ID,
        start_date: '2026-01-01',
        end_date: '2026-12-31',
        start_time: '07:30',
        end_time: '15:30',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('doctor_schedules', null, {});
  },
};
