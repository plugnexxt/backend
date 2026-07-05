import { Model, DataTypes } from "sequelize";
import sequelize from "../connection.js";

class Pago extends Model {}

Pago.init(
  {
    id_pago: {
      type: DataTypes.INTEGER,
      primaryKey: true
    },
    id_session: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    id_usuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true
    },
    fecha_pago: {
      type: DataTypes.DATE,
      allowNull: false
    },
    monto_total: {
      type: DataTypes.DECIMAL(10,2),
      allowNull: true
    },
    metodo_pago: {
      type: DataTypes.STRING(50),
      allowNull: true
    }, 
    estado: {
      type: DataTypes.STRING(20),
      allowNull: true
    }, 
  },
  {
    sequelize,
    timestamps: false,
    tableName: 'pago',
    modelName: "Pago"
  }
);
export default Pago;
