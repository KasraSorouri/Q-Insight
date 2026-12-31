import { Material, NokDetect, NokDismantleMaterials, Product, WorkShift } from '../../../models';
import Claim from '../../../models/claim';
import { NewClaimData } from '../types';
import { claimStatusProcessor } from '../utils/dataProcessor';

const query = {
  attributes: { exclude: [] },
  include: [
    {
      model: Material,
      as: 'material',
      attributes: ['id', 'itemShortName', 'itemLongName', 'itemCode', 'price', 'unit', 'traceable', 'active'],
    },
    {
      model: NokDetect,
      as: 'nokDetect',
      attributes: ['productSN', 'detectTime', 'description', 'productStatus', 'productId', 'detectShiftId'],
      include: [
        {
          model: WorkShift,
          as: 'detectedShift',
          attributes: ['shiftCode'],
        },
        {
          model: Product,
          as: 'product',
          attributes: ['productName', 'productCode'],
        },
      ],
    },
  ],
};

// Get all Claims
const getAllClaims = async (): Promise<NokDismantleMaterials[]> => {
  try {
    const claims = await NokDismantleMaterials.findAll({
      where: {
        materialStatus: 'CLAIMABLE',
      },
      attributes: query.attributes,
      include: query.include,
    });
    return claims;
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`No Claims found: ${err.message}`, { cause: err });
    }
    throw new Error('No Claims found', { cause: err });
  }
};

// Get Pending Claims
const getPendingClaims = async (): Promise<NokDismantleMaterials[]> => {
  try {
    const claims = await NokDismantleMaterials.findAll({
      where: {
        materialStatus: 'CLAIMABLE',
        claimStatus: 'PENDING',
      },
      attributes: query.attributes,
      include: query.include,
    });
    return claims;
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`No Claims found: ${err.message}`, { cause: err });
    }
    throw new Error('No Claims found', { cause: err });
  }
};

// Update Claim Status
const updateClaimStatus = async (claimId: number, claimData: Claim): Promise<boolean> => {
  const newClaimData: NewClaimData = claimStatusProcessor(claimData);
  try {
    const claimed = await NokDismantleMaterials.findByPk(claimId);
    if (!claimed) {
      throw new Error('Claim not found');
    }
    claimed.claimStatus = newClaimData.claimStatus;
    await claimed.save();

    const { claimStatus: _, ...claimData } = newClaimData;
    await Claim.upsert(claimData);

    return true;
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw new Error(`Claim not found: ${err.message}`, { cause: err });
    }
    throw new Error('Claim not found', { cause: err });
  }
};

export default {
  getAllClaims,
  getPendingClaims,
  updateClaimStatus,
};
