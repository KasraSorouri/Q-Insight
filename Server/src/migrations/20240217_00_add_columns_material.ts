import { DataTypes, QueryInterface } from 'sequelize';

export const up = async ({ context }: { context: QueryInterface }): Promise<void> => {
  await context.addColumn('materials', 'traceable', {
    type: DataTypes.BOOLEAN,
  });
};

export const down = async ({ context }: { context: QueryInterface }): Promise<void> => {
  await context.removeColumn('materials', 'traceable');
};
