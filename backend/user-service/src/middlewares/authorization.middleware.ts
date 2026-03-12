import { ForbiddenError } from '@casl/ability';
import { createAbility } from '../utils/casl/abilities.utils';
import { getUserPermission, findUser } from '../models/user.model';
import HttpError from '../utils/error-handler.utils';
import { OptionalString } from '../types/app.types';
import { findRole } from '../models/role.model';

const getUserPermissionsFromUserId = async (user_id: string) => {
    try {
        const user = await findUser(
            {
                id: user_id
            },
            {
                id: true,
                role_id: true
            }
        );

        return getUserPermission(user.role_id)
    } catch (error) {
        console.error('Error verifying token:', error);
        return null;
    }
};

const authorize = (action: string, subject: string) => {
    return async (req: any, res: any, next: any) => {
        try {
            const userData: any = req.user_data;
            const permissions = await getUserPermissionsFromUserId(userData.user_id);

            if (!permissions) {
                throw new HttpError('Unauthorized: Invalid token', 401);
            }

            let entitySchoolId: OptionalString;
            if (req?.params?.id) {
                switch (subject) {
                    case 'role':
                        const entityRow = await findRole({
                            id: Number(req.params.id)
                        })

                        entitySchoolId = entityRow?.school_id;
                        break;

                    default:
                        break;
                }
            }

            if (req?.body?.school_id) {
                entitySchoolId = req.body.school_id
            }

            // Create ability instance for the user
            const ability = await createAbility(permissions, entitySchoolId ? userData.school_id : undefined);

            // Check if the user can perform the action on the subject
            ForbiddenError.from(ability).throwUnlessCan(action.toLowerCase(), { __caslSubjectType__: subject.toLowerCase(), school_id: entitySchoolId });

            next();
        } catch (error) {
            console.error(error)
            let errData;
            if (error instanceof ForbiddenError) {
                errData = {
                    message: 'Forbidden: You do not have permission to perform this action',
                    action,
                    subject
                }
            }

            throw new HttpError('Forbidden: You do not have permission to perform this action', 403, errData,);
        }
    };
};

export { authorize };