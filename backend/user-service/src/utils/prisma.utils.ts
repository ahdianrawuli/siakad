import { PrismaClient } from '../generated/client'
import moment from 'moment'

const prisma = new PrismaClient().$extends({
  query: {
    $allModels: {
      // async update({ model, args, query }) {
      //   const newArgs = args;
      //   if (model !== 'RolePermission') newArgs.data = { ...args.data, updated_at: moment().format() }

      //   return query(newArgs);
      // },
      async findMany({ model, args, query }) {
        const newArgs = args;
        if (!['RolePermission', 'OldDataDeleted'].includes(model)) newArgs.where = { ...args.where, deleted_at: null as any };

        return query(newArgs)
      },
      async count({ model, args, query }) {
        const newArgs = args;
        if (!['RolePermission', 'OldDataDeleted'].includes(model)) newArgs.where = { ...args.where, deleted_at: null as any }

        return query(newArgs)
      },
    },
  },
}) as PrismaClient;;

export default prisma;