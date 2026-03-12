import { PrismaClient } from '../generated/client'
import moment from 'moment'

const prisma = new PrismaClient().$extends({
  query: {
    $allModels: {
      async update({ model, args, query }) {
        const newArgs = args;
        if (model !== 'RolePermission') newArgs.data = { ...args.data, updated_at: moment().format() }
console.log(newArgs.data, "DATAAAAAAAAAAAAAAA")
        return query(newArgs);
      },
    },
  },
});

module.exports = prisma;