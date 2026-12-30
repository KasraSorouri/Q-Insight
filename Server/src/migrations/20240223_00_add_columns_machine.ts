import { DataTypes, QueryInterface } from 'sequelize';

export const up = async ({ context }: { context: QueryInterface }): Promise<void> => {
  await context.addColumn('machines', 'station_id', {
    type: DataTypes.INTEGER,
    references: { model: 'stations', key: 'id' },
    onUpdate: 'CASCADE',
    onDelete: 'CASCADE',
  });
};

export const down = async ({ context }: { context: QueryInterface }): Promise<void> => {
  await context.removeColumn('machines', 'station_id');
};
