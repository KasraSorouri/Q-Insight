import { DataTypes, QueryInterface } from 'sequelize';

interface MigrationContext {
  context: QueryInterface;
}

export const up = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.removeColumn('nok_dismantle_materials', 'qty');
  await queryInterface.addColumn('nok_dismantle_materials', 'actual_dismantled_qty', {
    type: DataTypes.INTEGER,
  });
};

export const down = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.removeColumn('nok_dismantle_materials', 'actual_dismantled_qty');
  await queryInterface.addColumn('nok_dismantle_materials', 'qty', {
    type: DataTypes.INTEGER,
  });
};
