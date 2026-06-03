'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Prediction extends Model {
    static associate(models) {
      Prediction.belongsTo(models.User, {
        foreignKey: 'patient_id',
        as: 'patient',
      });
      Prediction.belongsTo(models.User, {
        foreignKey: 'doctor_id',
        as: 'doctor',
      });
    }
  }

  Prediction.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      patient_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      doctor_id: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      scan_code: {
        type: DataTypes.STRING(20),
        allowNull: false,
        unique: true,
      },
      ref_code: {
        type: DataTypes.STRING(20),
        allowNull: true,
        unique: true,
      },
      vts_code: {
        type: DataTypes.STRING(20),
        allowNull: true,
        unique: true,
      },
      image_path: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      prediction_label: {
        type: DataTypes.STRING(50),
        allowNull: false,
      },
      confidence_score: {
        type: DataTypes.FLOAT,
        allowNull: false,
      },
      ctr_ratio: {
        type: DataTypes.FLOAT,
        allowNull: true,
      },
      ctr_status: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      heart_size: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      calcification: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      pleural_effusion: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      nodule_detection: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      cardiac_contour: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      lung_field_congestion: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      ai_insight: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      patient_notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      doctor_notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      doctor_assessment: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      ai_accuracy_confirmed: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      ecg_required: {
        type: DataTypes.BOOLEAN,
        allowNull: true,
      },
      status: {
        type: DataTypes.ENUM(
          'pending_ai',
          'pending_doctor',
          'pending_notes',
          'waiting_verification',
          'verified'
        ),
        defaultValue: 'pending_ai',
      },
      model_version: {
        type: DataTypes.STRING(30),
        allowNull: false,
      },
      verified_at: {
        type: DataTypes.DATE,
        allowNull: true,
      },
      notes: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
    },
    {
      sequelize,
      modelName: 'Prediction',
      tableName: 'predictions',
      timestamps: true,
      underscored: true,
    }
  );

  return Prediction;
};
