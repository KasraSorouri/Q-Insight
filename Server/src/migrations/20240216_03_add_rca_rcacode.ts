import { DataTypes, QueryInterface } from 'sequelize';

export const up = async ({ context }: { context: QueryInterface }): Promise<void> => {
  (await context.createTable('rca_codes', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    rca_code: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    rca_desc: {
      type: DataTypes.STRING,
    },
    active: {
      type: DataTypes.BOOLEAN,
    },
  }),
    await context.createTable('rcas', {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      rca_code_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'rca_codes', key: 'id' },
        onUpdate: 'CASCADE',
      },
      nok_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: { model: 'nok_detects', key: 'id' },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      wh_cause_id: {
        type: DataTypes.INTEGER,
      },
      wh_cause_name: {
        type: DataTypes.STRING,
      },
      description: {
        type: DataTypes.STRING,
      },
      improve_suggestion: {
        type: DataTypes.STRING,
      },
      create_by: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    }));
};

export const down = async ({ context }: { context: QueryInterface }): Promise<void> => {
  await context.dropTable('rcas');
  await context.dropTable('rca_codes');
};
