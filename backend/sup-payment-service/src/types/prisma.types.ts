import { Prisma } from "../generated/client";

export type PrismaTransaction = Prisma.TransactionClient;

export type InvoiceWhereInput = Prisma.invoicesWhereInput | undefined;
export type InvoiceOrderByWithRelationInput = Prisma.invoicesOrderByWithRelationInput;
export type InvoiceUncheckedCreateInput = Prisma.invoicesUncheckedCreateInput;
export type InvoiceUncheckedUpdateInput = Prisma.invoicesUncheckedUpdateInput;
export type InvoiceWhereUniqueInput = Prisma.invoicesWhereUniqueInput;
export type InvoiceInclude = Prisma.invoicesInclude;
export type PaymentHistoryUncheckedCreateInput = Prisma.payment_historiesUncheckedCreateInput;
export type PaymentProofUncheckedCreateInput = Prisma.payment_proofUncheckedCreateInput;

export type VirtualAccountWhereInput = Prisma.virtual_accountWhereInput;
export type VirtualAccountWhereUniqueInput = Prisma.virtual_accountWhereUniqueInput;
export type VirtualAccountUncheckedCreateInput = Prisma.virtual_accountUncheckedCreateInput;
export type VirtualAccountCreateInput = Prisma.virtual_accountCreateInput;
export type VirtualAccountInclude = Prisma.virtual_accountInclude;
export type VirtualAccountUncheckedUpdateInput = Prisma.virtual_accountUncheckedUpdateInput;


// SPP
export type SppFeeWhereInput = Prisma.spp_feesWhereInput;
export type SppFeeOrderByWithRelationInput = Prisma.spp_feesOrderByWithRelationInput;
export type SppFeeWhereUniqueInput = Prisma.spp_feesWhereUniqueInput;
export type SppFeeUncheckedCreateInput = Prisma.spp_feesUncheckedCreateInput;
export type SppFeeCreateInput = Prisma.spp_feesCreateInput;
export type SppFeeInclude = Prisma.spp_feesInclude;
export type SppFeeUncheckedUpdateInput = Prisma.spp_feesUncheckedUpdateInput;

export type SppBillWhereInput = Prisma.spp_billsWhereInput;
export type SppBillOrderByWithRelationInput = Prisma.spp_billsOrderByWithRelationInput;
export type SppBillWhereUniqueInput = Prisma.spp_billsWhereUniqueInput;
export type SppBillUncheckedCreateInput = Prisma.spp_billsUncheckedCreateInput;
export type SppBillCreateInput = Prisma.spp_billsCreateInput;
export type SppBillInclude = Prisma.spp_billsInclude;
export type SppBillUncheckedUpdateInput = Prisma.spp_billsUncheckedUpdateInput;