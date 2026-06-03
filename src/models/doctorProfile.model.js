'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class DoctorProfile extends Model {
    static associate(models) {
      DoctorProfile.belongsTo(models.User, {
        foreignKey: 'user_id',
        as: 'user',
      });
      DoctorProfile.hasMany(models.DoctorSchedule, {
        foreignKey: 'doctor_id',
        as: 'schedules',
      });
    }
  }

  DoctorProfile.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        unique: true,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      sip_number: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true,
      },
      subspecialist: {
        type: DataTypes.STRING(100),
        allowNull: false,
      },
      experience_years: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      about: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      profile_photo: {
        type: DataTypes.STRING(255),
        allowNull: true,
      },
      is_verified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      is_online: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
    },
    {
      sequelize,
      modelName: 'DoctorProfile',
      tableName: 'doctor_profiles',
      timestamps: true,
      underscored: true,
    }
  );

  return DoctorProfile;
};
