'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class DoctorSchedule extends Model {
    static associate(models) {
      DoctorSchedule.belongsTo(models.DoctorProfile, {
        foreignKey: 'doctor_id',
        as: 'doctorProfile',
      });
    }
  }

  DoctorSchedule.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      doctor_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'doctor_profiles',
          key: 'id',
        },
      },
      start_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      end_date: {
        type: DataTypes.DATEONLY,
        allowNull: false,
      },
      start_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
      end_time: {
        type: DataTypes.TIME,
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: 'DoctorSchedule',
      tableName: 'doctor_schedules',
      timestamps: true,
      underscored: true,
    }
  );

  return DoctorSchedule;
};
