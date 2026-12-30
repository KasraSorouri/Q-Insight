import { DataTypes, QueryInterface } from 'sequelize';

export const up = async ({ context }: { context: QueryInterface }): Promise<void> => {
  await context.createTable('class_codes', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    class_name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    class_code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    class_desc: {
      type: DataTypes.STRING,
    },
    active: {
      type: DataTypes.BOOLEAN,
    },
  });
};

export const down = async ({ context }: { context: QueryInterface }) => {
  await context.dropTable('class_codes');
};
