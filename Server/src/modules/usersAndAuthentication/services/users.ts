import { User, Role, Right, UserQuery } from '../../../models';
import { NewUser } from '../types';
import { userProcessor } from '../utils/dataProcessor';

// Define User query
const query: UserQuery = {
  attributes: { exclude: ['password', 'userRoles'] },
  include: [
    {
      model: Role,
      as: 'roles',
      attributes: ['id', 'roleName', 'active'],
      through: {
        attributes: [],
      },
      include: [
        {
          model: Right,
          as: 'rights',
          attributes: ['id', 'right'],
          through: {
            attributes: [],
          },
        },
      ],
    },
  ],
};

// Get all Users
const getAllUsers = async (): Promise<User[]> => {
  const users = await User.findAll(query);
  return users;
};

// Get a User based on ID
const getUser = async (id: number): Promise<User> => {
  const user = await User.findByPk(id, query);

  if (!user) {
    throw new Error('the user not found');
  }
  return user;
};

// Create a new User
const createUser = async (userData: unknown): Promise<User> => {
  const processedUserData = await userProcessor(userData);

  if (typeof processedUserData.password === 'string') {
    const newUserData = processedUserData as NewUser;
    try {
      const newUser: User = await User.create(newUserData);
      if ('roles' in newUserData && Array.isArray(newUserData.roles)) {
        const roles = newUserData.roles.filter(
          (role): role is number => typeof role === 'number',
        );
        const updatedUser = await updateUserRoles(newUser.id, roles);
        return updatedUser;
      } else {
        return newUser;
      }
    } catch (err: unknown) {
      console.error('Error creating user:', err);
      let errorMessage = '';
      if (err instanceof Error) {
        errorMessage += ' Error: ' + err.message;
      }
      throw new Error(errorMessage);
    }
  } else {
    throw new Error('Incorrect or missing data!');
  }
};

// Update an User
const updateUser = async (id: number, userData: unknown): Promise<User> => {
  const newUserData = await userProcessor(userData);

  try {
    const user = await User.findByPk(id);
    if (!user) {
      throw new Error('User not found!');
    }
    await user.update(newUserData);
    if ('roles' in newUserData && newUserData.roles) {
      const { roles } = newUserData;
      const updatedUser = await updateUserRoles(id, roles);
      return updatedUser;
    } else {
      return user;
    }
  } catch (err: unknown) {
    let errorMessage = '';
    if (err instanceof Error) {
      errorMessage += ' Error: ' + err.message;
    }
    throw new Error(errorMessage);
  }
};

// Assign Roles to a User
const updateUserRoles = async (id: number, roles: number[]): Promise<User> => {
  const user = await User.findByPk(id);
  if (!user) {
    throw new Error('user not found');
  }

  /* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-call */
  await (user as any).setRoles([]);
  const okRoles = await Role.findAll({
    where: { id: [...roles], active: true },
  });
  try {
    /* eslint-disable @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-call */
    await (user as any).addRoles(okRoles);
    const updatedUser = await User.findByPk(id, query);
    if (!updatedUser) {
      throw new Error('the user not found');
    }
    return updatedUser;
  } catch (err) {
    // eslint-disable-next-line quotes
    let errorMessage = "Something went wrong. Check user's roles again";
    if (err instanceof Error) {
      errorMessage += ' Error: ' + err.message;
    }
    throw new Error(errorMessage);
  }
};

export default {
  getAllUsers,
  getUser,
  createUser,
  updateUser,
  updateUserRoles
};
