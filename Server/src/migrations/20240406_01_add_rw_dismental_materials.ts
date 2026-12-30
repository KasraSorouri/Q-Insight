import { DataTypes, QueryInterface } from 'sequelize';

interface MigrationContext {
  context: QueryInterface;
}

export const up = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.createTable('rw_dismantled_materials', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    rework_id: {
      type: DataTypes.INTEGER,
      references: { model: 'reworks', key: 'id' },
    },
    recipe_bom_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: 'recipe_boms', key: 'id' },
    },
    dismantled_qty: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    note: {
      type: DataTypes.STRING,
    },
    mandatory_remove: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  });
};

export const down = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.dropTable('rw_dismantled_materials');
};
