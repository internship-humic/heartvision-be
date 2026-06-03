'use strict';

const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

// Pre-defined UUIDs for referencing in other seeders
const PATIENT_1_ID = '11111111-1111-1111-1111-111111111111';
const PATIENT_2_ID = '22222222-2222-2222-2222-222222222222';
const DOCTOR_1_ID = '33333333-3333-3333-3333-333333333333';
const DOCTOR_2_ID = '44444444-4444-4444-4444-444444444444';
const DOCTOR_3_ID = '55555555-5555-5555-5555-555555555555';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const hashedPassword = await bcrypt.hash('password123', 10);

    await queryInterface.bulkInsert('users', [
      // Patients
      {
        id: PATIENT_1_ID,
        full_name: 'Elena Fisher',
        email: 'elena@example.com',
        password: hashedPassword,
        role: 'patient',
        phone: '+62812345678',
        date_of_birth: '1995-03-15',
        blood_type: 'A+',
        allergies: 'None',
        address: 'Jl. Sudirman No. 45, Jakarta',
        status: 'active',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: PATIENT_2_ID,
        full_name: 'Nathan Drake',
        email: 'nathan@example.com',
        password: hashedPassword,
        role: 'patient',
        phone: '+62898765432',
        date_of_birth: '1990-08-22',
        blood_type: 'O+',
        allergies: 'Penicillin',
        address: 'Jl. Gatot Subroto No. 12, Jakarta',
        status: 'active',
        created_at: new Date(),
        updated_at: new Date(),
      },
      // Doctors
      {
        id: DOCTOR_1_ID,
        full_name: 'Dr. Siti Aminah',
        email: 'siti.aminah@example.com',
        password: hashedPassword,
        role: 'doctor',
        phone: '+62811223344',
        date_of_birth: '1980-06-10',
        blood_type: 'B+',
        allergies: null,
        address: 'Jl. HR Rasuna Said No. 89, Jakarta',
        status: 'active',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: DOCTOR_2_ID,
        full_name: 'Dr. Ahmad Rizki',
        email: 'ahmad.rizki@example.com',
        password: hashedPassword,
        role: 'doctor',
        phone: '+62855667788',
        date_of_birth: '1978-12-01',
        blood_type: 'AB+',
        allergies: null,
        address: 'Jl. Thamrin No. 56, Jakarta',
        status: 'active',
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        id: DOCTOR_3_ID,
        full_name: 'Dr. Maya Putri',
        email: 'maya.putri@example.com',
        password: hashedPassword,
        role: 'doctor',
        phone: '+62877889900',
        date_of_birth: '1985-04-20',
        blood_type: 'O-',
        allergies: null,
        address: 'Jl. Kuningan No. 33, Jakarta',
        status: 'active',
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('users', null, {});
  },
};
