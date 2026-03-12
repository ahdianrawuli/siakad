import { AbilityBuilder, Ability } from '@casl/ability';
import { NullableString } from '../../types/app.types';

function defineAbilitiesFor(permissions: any = [], school_id: NullableString) {
    const { can, build } = new AbilityBuilder(Ability);
    for (const permission of permissions) {
        const actions = permission.action
        const subject = permission.menu.alias

        actions.map((action: string) => {
            if (school_id) {
                can(action.toLowerCase(), subject.toLowerCase(), { school_id: school_id });
            } else {
                can(action.toLowerCase(), subject.toLowerCase());
            }
        })
    }

    return build();
}

async function createAbility(permissions: any, school_id: NullableString) {
    // User might not be provided in some cases (e.g., checking public resources)
    if (!permissions) {
        const { can, build } = new AbilityBuilder(Ability);
        return build();
    }

    return defineAbilitiesFor(permissions, school_id);
}

export {
    createAbility,
    defineAbilitiesFor
};