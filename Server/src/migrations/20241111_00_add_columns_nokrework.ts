import { DataTypes, QueryInterface } from 'sequelize';

interface MigrationContext {
  context: QueryInterface;
}

export const up = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.addColumn('nok_reworks', 'lock_edit', {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  });
  await queryInterface.addColumn('nok_reworks', 'used_material_cost', {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  });
  await queryInterface.addColumn('nok_reworks', 'dismantled_material_cost', {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  });
  await queryInterface.addColumn('nok_reworks', 'recipes_wasted_time', {
    type: DataTypes.INTEGER,
    defaultValue: 0,
  });
};

export const down = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.removeColumn('nok_reworks', 'lock_edit');
  await queryInterface.removeColumn('nok_reworks', 'used_material_cost');
  await queryInterface.removeColumn('nok_reworks', 'dismantled_material_cost');
  await queryInterface.removeColumn('nok_reworks', 'recipes_wasted_time');
};
