
import { Router, type Router as RouterType } from 'express';
import { getHomePage } from '../controllers';
    import { TryCatch } from '@/utils/asyncHandler';
const router: RouterType = Router();
router.route('/').get(TryCatch(getHomePage));
export default router;
