import { DataTypes, QueryInterface } from 'sequelize';

interface MigrationContext {
  context: QueryInterface;
}

export const up = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.addColumn('nok_dismantle_materials', 'unit_price', {
    type: DataTypes.DECIMAL,
    defaultValue: 0,
  });
};

export const down = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.removeColumn('nok_dismantle_materials', 'unit_price');
};
