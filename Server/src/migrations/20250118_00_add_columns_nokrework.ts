import { DataTypes, QueryInterface } from 'sequelize';

interface MigrationContext {
  context: QueryInterface;
}

export const up = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.addColumn('nok_reworks', 'rework_station_id', {
    type: DataTypes.INTEGER,
  });
};

export const down = async ({ context: queryInterface }: MigrationContext): Promise<void> => {
  await queryInterface.removeColumn('nok_reworks', 'rework_station_id');
};
