import { QueryTypes, QueryInterface } from 'sequelize';
import { Role, User } from '../modules/usersAndAuthentication/types';
import { passwordHashMaker } from '../modules/usersAndAuthentication/utils/dataProcessor';

export const up = async ({ context }: { context: QueryInterface }): Promise<void> => {
  const userAdminExist = await context.sequelize.query("SELECT * FROM users WHERE username = 'admin'", {
    type: QueryTypes.SELECT,
  });

  if (userAdminExist.length === 0) {
    await context.bulkInsert(
      'users',
      [
        {
          username: 'admin',
          password: await passwordHashMaker('secret'),
          first_name: 'administrator',
          last_name: '*',
          active: true,
          date_created: new Date(),
        },
      ],
      {},
    );
  }

  const [roleAdminExist] = await context.sequelize.query("SELECT * FROM roles WHERE role_name = 'Admin'", {
    type: QueryTypes.SELECT,
  });

  if (!roleAdminExist) {
    await context.bulkInsert(
      'roles',
      [
        {
          role_name: 'Admin',
          active: true,
        },
      ],
      {},
    );
  }

  const [userAdmin]: User[] = await context.sequelize.query("SELECT * FROM users WHERE username = 'admin'", {
    type: QueryTypes.SELECT,
  });

  const [roleAdmin]: Role[] = await context.sequelize.query("SELECT * FROM roles WHERE role_name = 'Admin'", {
    type: QueryTypes.SELECT,
  });

  console.log('user admin ->', userAdmin.id, '   * role admin ->', roleAdmin.id);
  await context.bulkInsert(
    'user_roles',
    [
      {
        user_id: userAdmin.id,
        role_id: roleAdmin.id,
      },
    ],
    {},
  );
};

export const down = async ({ context }: { context: QueryInterface }): Promise<void> => {
  const [userAdmin]: User[] = await context.sequelize.query("SELECT * FROM users WHERE username = 'admin'", {
    type: QueryTypes.SELECT,
  });

  if (userAdmin) {
    await Promise.all([
      context.bulkDelete('user_roles', { user_id: userAdmin.id }, {}),
      context.bulkDelete('users', { username: 'admin' }, {}),
      context.bulkDelete('roles', { role_name: 'Admin' }, {}),
    ]);
  }
};
