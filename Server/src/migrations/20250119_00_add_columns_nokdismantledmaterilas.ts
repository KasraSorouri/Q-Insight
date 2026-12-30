import { DataTypes, QueryInterface } from 'sequelize';

interface MigrationContext {
  context: QueryInterface;
}

export const up = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.addColumn('nok_dismantle_materials', 'rw_dismantled_material_id', {
    type: DataTypes.INTEGER,
  });
};

export const down = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.removeColumn('nok_dismantle_materials', 'rw_dismantled_material_id');
};
