'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('predictions', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.literal('uuid_generate_v4()'),
        primaryKey: true,
        allowNull: false,
      },
      patient_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      doctor_id: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL',
      },
      scan_code: {
        type: Sequelize.STRING(20),
        allowNull: false,
        unique: true,
      },
      ref_code: {
        type: Sequelize.STRING(20),
        allowNull: true,
        unique: true,
      },
      vts_code: {
        type: Sequelize.STRING(20),
        allowNull: true,
        unique: true,
      },
      image_path: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },
      prediction_label: {
        type: Sequelize.STRING(50),
        allowNull: false,
      },
      confidence_score: {
        type: Sequelize.FLOAT,
        allowNull: false,
      },
      ctr_ratio: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },
      ctr_status: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      heart_size: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      calcification: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      pleural_effusion: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      nodule_detection: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      cardiac_contour: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },
      lung_field_congestion: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      ai_insight: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      patient_notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      doctor_notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      doctor_assessment: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      ai_accuracy_confirmed: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
      },
      ecg_required: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM(
          'pending_ai',
          'pending_doctor',
          'pending_notes',
          'waiting_verification',
          'verified'
        ),
        defaultValue: 'pending_ai',
      },
      model_version: {
        type: Sequelize.STRING(30),
        allowNull: false,
      },
      verified_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('NOW()'),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('predictions');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_predictions_status";');
  },
};
