import { Model, DataTypes } from "sequelize";
import sequelize from "../connection.js";

class Usuario extends Model {}

Usuario.init(
  {
    id_usuario: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: false
    },

    tipo_usuario: {
      type: DataTypes.ENUM("NATURAL", "JURIDICA"),
      allowNull: false
    },

    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true,
      validate: {
        isEmail: true
      }
    },

    celular: {
      type: DataTypes.STRING(20),
      allowNull: true,
      unique: true
    },

    contrasena: {
      type: DataTypes.STRING(255),
      allowNull: false
    },

    token: {
      type: DataTypes.TEXT,
      allowNull: true
    }

  },
  {
    sequelize,
    modelName: "Usuario",
    tableName: "usuario",
    timestamps: false
  }
);

export default Usuario;