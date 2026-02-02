import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SurveySubmissionModel = runtime.Types.Result.DefaultSelection<Prisma.$SurveySubmissionPayload>;
export type AggregateSurveySubmission = {
    _count: SurveySubmissionCountAggregateOutputType | null;
    _avg: SurveySubmissionAvgAggregateOutputType | null;
    _sum: SurveySubmissionSumAggregateOutputType | null;
    _min: SurveySubmissionMinAggregateOutputType | null;
    _max: SurveySubmissionMaxAggregateOutputType | null;
};
export type SurveySubmissionAvgAggregateOutputType = {
    id: number | null;
    surveyId: number | null;
    officerId: number | null;
};
export type SurveySubmissionSumAggregateOutputType = {
    id: number | null;
    surveyId: number | null;
    officerId: number | null;
};
export type SurveySubmissionMinAggregateOutputType = {
    id: number | null;
    surveyId: number | null;
    officerId: number | null;
    submittedAt: Date | null;
};
export type SurveySubmissionMaxAggregateOutputType = {
    id: number | null;
    surveyId: number | null;
    officerId: number | null;
    submittedAt: Date | null;
};
export type SurveySubmissionCountAggregateOutputType = {
    id: number;
    surveyId: number;
    officerId: number;
    submittedAt: number;
    _all: number;
};
export type SurveySubmissionAvgAggregateInputType = {
    id?: true;
    surveyId?: true;
    officerId?: true;
};
export type SurveySubmissionSumAggregateInputType = {
    id?: true;
    surveyId?: true;
    officerId?: true;
};
export type SurveySubmissionMinAggregateInputType = {
    id?: true;
    surveyId?: true;
    officerId?: true;
    submittedAt?: true;
};
export type SurveySubmissionMaxAggregateInputType = {
    id?: true;
    surveyId?: true;
    officerId?: true;
    submittedAt?: true;
};
export type SurveySubmissionCountAggregateInputType = {
    id?: true;
    surveyId?: true;
    officerId?: true;
    submittedAt?: true;
    _all?: true;
};
export type SurveySubmissionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveySubmissionWhereInput;
    orderBy?: Prisma.SurveySubmissionOrderByWithRelationInput | Prisma.SurveySubmissionOrderByWithRelationInput[];
    cursor?: Prisma.SurveySubmissionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SurveySubmissionCountAggregateInputType;
    _avg?: SurveySubmissionAvgAggregateInputType;
    _sum?: SurveySubmissionSumAggregateInputType;
    _min?: SurveySubmissionMinAggregateInputType;
    _max?: SurveySubmissionMaxAggregateInputType;
};
export type GetSurveySubmissionAggregateType<T extends SurveySubmissionAggregateArgs> = {
    [P in keyof T & keyof AggregateSurveySubmission]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSurveySubmission[P]> : Prisma.GetScalarType<T[P], AggregateSurveySubmission[P]>;
};
export type SurveySubmissionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveySubmissionWhereInput;
    orderBy?: Prisma.SurveySubmissionOrderByWithAggregationInput | Prisma.SurveySubmissionOrderByWithAggregationInput[];
    by: Prisma.SurveySubmissionScalarFieldEnum[] | Prisma.SurveySubmissionScalarFieldEnum;
    having?: Prisma.SurveySubmissionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SurveySubmissionCountAggregateInputType | true;
    _avg?: SurveySubmissionAvgAggregateInputType;
    _sum?: SurveySubmissionSumAggregateInputType;
    _min?: SurveySubmissionMinAggregateInputType;
    _max?: SurveySubmissionMaxAggregateInputType;
};
export type SurveySubmissionGroupByOutputType = {
    id: number;
    surveyId: number;
    officerId: number;
    submittedAt: Date;
    _count: SurveySubmissionCountAggregateOutputType | null;
    _avg: SurveySubmissionAvgAggregateOutputType | null;
    _sum: SurveySubmissionSumAggregateOutputType | null;
    _min: SurveySubmissionMinAggregateOutputType | null;
    _max: SurveySubmissionMaxAggregateOutputType | null;
};
type GetSurveySubmissionGroupByPayload<T extends SurveySubmissionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SurveySubmissionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SurveySubmissionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SurveySubmissionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SurveySubmissionGroupByOutputType[P]>;
}>>;
export type SurveySubmissionWhereInput = {
    AND?: Prisma.SurveySubmissionWhereInput | Prisma.SurveySubmissionWhereInput[];
    OR?: Prisma.SurveySubmissionWhereInput[];
    NOT?: Prisma.SurveySubmissionWhereInput | Prisma.SurveySubmissionWhereInput[];
    id?: Prisma.IntFilter<"SurveySubmission"> | number;
    surveyId?: Prisma.IntFilter<"SurveySubmission"> | number;
    officerId?: Prisma.IntFilter<"SurveySubmission"> | number;
    submittedAt?: Prisma.DateTimeFilter<"SurveySubmission"> | Date | string;
    survey?: Prisma.XOR<Prisma.SurveyScalarRelationFilter, Prisma.SurveyWhereInput>;
    officer?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    answers?: Prisma.SubmissionAnswerListRelationFilter;
};
export type SurveySubmissionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    officerId?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrder;
    survey?: Prisma.SurveyOrderByWithRelationInput;
    officer?: Prisma.UserOrderByWithRelationInput;
    answers?: Prisma.SubmissionAnswerOrderByRelationAggregateInput;
};
export type SurveySubmissionWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.SurveySubmissionWhereInput | Prisma.SurveySubmissionWhereInput[];
    OR?: Prisma.SurveySubmissionWhereInput[];
    NOT?: Prisma.SurveySubmissionWhereInput | Prisma.SurveySubmissionWhereInput[];
    surveyId?: Prisma.IntFilter<"SurveySubmission"> | number;
    officerId?: Prisma.IntFilter<"SurveySubmission"> | number;
    submittedAt?: Prisma.DateTimeFilter<"SurveySubmission"> | Date | string;
    survey?: Prisma.XOR<Prisma.SurveyScalarRelationFilter, Prisma.SurveyWhereInput>;
    officer?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    answers?: Prisma.SubmissionAnswerListRelationFilter;
}, "id">;
export type SurveySubmissionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    officerId?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrder;
    _count?: Prisma.SurveySubmissionCountOrderByAggregateInput;
    _avg?: Prisma.SurveySubmissionAvgOrderByAggregateInput;
    _max?: Prisma.SurveySubmissionMaxOrderByAggregateInput;
    _min?: Prisma.SurveySubmissionMinOrderByAggregateInput;
    _sum?: Prisma.SurveySubmissionSumOrderByAggregateInput;
};
export type SurveySubmissionScalarWhereWithAggregatesInput = {
    AND?: Prisma.SurveySubmissionScalarWhereWithAggregatesInput | Prisma.SurveySubmissionScalarWhereWithAggregatesInput[];
    OR?: Prisma.SurveySubmissionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SurveySubmissionScalarWhereWithAggregatesInput | Prisma.SurveySubmissionScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"SurveySubmission"> | number;
    surveyId?: Prisma.IntWithAggregatesFilter<"SurveySubmission"> | number;
    officerId?: Prisma.IntWithAggregatesFilter<"SurveySubmission"> | number;
    submittedAt?: Prisma.DateTimeWithAggregatesFilter<"SurveySubmission"> | Date | string;
};
export type SurveySubmissionCreateInput = {
    submittedAt?: Date | string;
    survey: Prisma.SurveyCreateNestedOneWithoutSubmissionsInput;
    officer: Prisma.UserCreateNestedOneWithoutSubmissionsInput;
    answers?: Prisma.SubmissionAnswerCreateNestedManyWithoutSubmissionInput;
};
export type SurveySubmissionUncheckedCreateInput = {
    id?: number;
    surveyId: number;
    officerId: number;
    submittedAt?: Date | string;
    answers?: Prisma.SubmissionAnswerUncheckedCreateNestedManyWithoutSubmissionInput;
};
export type SurveySubmissionUpdateInput = {
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    survey?: Prisma.SurveyUpdateOneRequiredWithoutSubmissionsNestedInput;
    officer?: Prisma.UserUpdateOneRequiredWithoutSubmissionsNestedInput;
    answers?: Prisma.SubmissionAnswerUpdateManyWithoutSubmissionNestedInput;
};
export type SurveySubmissionUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    officerId?: Prisma.IntFieldUpdateOperationsInput | number;
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    answers?: Prisma.SubmissionAnswerUncheckedUpdateManyWithoutSubmissionNestedInput;
};
export type SurveySubmissionCreateManyInput = {
    id?: number;
    surveyId: number;
    officerId: number;
    submittedAt?: Date | string;
};
export type SurveySubmissionUpdateManyMutationInput = {
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveySubmissionUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    officerId?: Prisma.IntFieldUpdateOperationsInput | number;
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveySubmissionListRelationFilter = {
    every?: Prisma.SurveySubmissionWhereInput;
    some?: Prisma.SurveySubmissionWhereInput;
    none?: Prisma.SurveySubmissionWhereInput;
};
export type SurveySubmissionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SurveySubmissionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    officerId?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrder;
};
export type SurveySubmissionAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    officerId?: Prisma.SortOrder;
};
export type SurveySubmissionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    officerId?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrder;
};
export type SurveySubmissionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    officerId?: Prisma.SortOrder;
    submittedAt?: Prisma.SortOrder;
};
export type SurveySubmissionSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    officerId?: Prisma.SortOrder;
};
export type SurveySubmissionScalarRelationFilter = {
    is?: Prisma.SurveySubmissionWhereInput;
    isNot?: Prisma.SurveySubmissionWhereInput;
};
export type SurveySubmissionCreateNestedManyWithoutOfficerInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutOfficerInput, Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput> | Prisma.SurveySubmissionCreateWithoutOfficerInput[] | Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput[];
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutOfficerInput | Prisma.SurveySubmissionCreateOrConnectWithoutOfficerInput[];
    createMany?: Prisma.SurveySubmissionCreateManyOfficerInputEnvelope;
    connect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
};
export type SurveySubmissionUncheckedCreateNestedManyWithoutOfficerInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutOfficerInput, Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput> | Prisma.SurveySubmissionCreateWithoutOfficerInput[] | Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput[];
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutOfficerInput | Prisma.SurveySubmissionCreateOrConnectWithoutOfficerInput[];
    createMany?: Prisma.SurveySubmissionCreateManyOfficerInputEnvelope;
    connect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
};
export type SurveySubmissionUpdateManyWithoutOfficerNestedInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutOfficerInput, Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput> | Prisma.SurveySubmissionCreateWithoutOfficerInput[] | Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput[];
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutOfficerInput | Prisma.SurveySubmissionCreateOrConnectWithoutOfficerInput[];
    upsert?: Prisma.SurveySubmissionUpsertWithWhereUniqueWithoutOfficerInput | Prisma.SurveySubmissionUpsertWithWhereUniqueWithoutOfficerInput[];
    createMany?: Prisma.SurveySubmissionCreateManyOfficerInputEnvelope;
    set?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    disconnect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    delete?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    connect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    update?: Prisma.SurveySubmissionUpdateWithWhereUniqueWithoutOfficerInput | Prisma.SurveySubmissionUpdateWithWhereUniqueWithoutOfficerInput[];
    updateMany?: Prisma.SurveySubmissionUpdateManyWithWhereWithoutOfficerInput | Prisma.SurveySubmissionUpdateManyWithWhereWithoutOfficerInput[];
    deleteMany?: Prisma.SurveySubmissionScalarWhereInput | Prisma.SurveySubmissionScalarWhereInput[];
};
export type SurveySubmissionUncheckedUpdateManyWithoutOfficerNestedInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutOfficerInput, Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput> | Prisma.SurveySubmissionCreateWithoutOfficerInput[] | Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput[];
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutOfficerInput | Prisma.SurveySubmissionCreateOrConnectWithoutOfficerInput[];
    upsert?: Prisma.SurveySubmissionUpsertWithWhereUniqueWithoutOfficerInput | Prisma.SurveySubmissionUpsertWithWhereUniqueWithoutOfficerInput[];
    createMany?: Prisma.SurveySubmissionCreateManyOfficerInputEnvelope;
    set?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    disconnect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    delete?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    connect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    update?: Prisma.SurveySubmissionUpdateWithWhereUniqueWithoutOfficerInput | Prisma.SurveySubmissionUpdateWithWhereUniqueWithoutOfficerInput[];
    updateMany?: Prisma.SurveySubmissionUpdateManyWithWhereWithoutOfficerInput | Prisma.SurveySubmissionUpdateManyWithWhereWithoutOfficerInput[];
    deleteMany?: Prisma.SurveySubmissionScalarWhereInput | Prisma.SurveySubmissionScalarWhereInput[];
};
export type SurveySubmissionCreateNestedManyWithoutSurveyInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutSurveyInput, Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput> | Prisma.SurveySubmissionCreateWithoutSurveyInput[] | Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput[];
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutSurveyInput | Prisma.SurveySubmissionCreateOrConnectWithoutSurveyInput[];
    createMany?: Prisma.SurveySubmissionCreateManySurveyInputEnvelope;
    connect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
};
export type SurveySubmissionUncheckedCreateNestedManyWithoutSurveyInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutSurveyInput, Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput> | Prisma.SurveySubmissionCreateWithoutSurveyInput[] | Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput[];
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutSurveyInput | Prisma.SurveySubmissionCreateOrConnectWithoutSurveyInput[];
    createMany?: Prisma.SurveySubmissionCreateManySurveyInputEnvelope;
    connect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
};
export type SurveySubmissionUpdateManyWithoutSurveyNestedInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutSurveyInput, Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput> | Prisma.SurveySubmissionCreateWithoutSurveyInput[] | Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput[];
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutSurveyInput | Prisma.SurveySubmissionCreateOrConnectWithoutSurveyInput[];
    upsert?: Prisma.SurveySubmissionUpsertWithWhereUniqueWithoutSurveyInput | Prisma.SurveySubmissionUpsertWithWhereUniqueWithoutSurveyInput[];
    createMany?: Prisma.SurveySubmissionCreateManySurveyInputEnvelope;
    set?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    disconnect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    delete?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    connect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    update?: Prisma.SurveySubmissionUpdateWithWhereUniqueWithoutSurveyInput | Prisma.SurveySubmissionUpdateWithWhereUniqueWithoutSurveyInput[];
    updateMany?: Prisma.SurveySubmissionUpdateManyWithWhereWithoutSurveyInput | Prisma.SurveySubmissionUpdateManyWithWhereWithoutSurveyInput[];
    deleteMany?: Prisma.SurveySubmissionScalarWhereInput | Prisma.SurveySubmissionScalarWhereInput[];
};
export type SurveySubmissionUncheckedUpdateManyWithoutSurveyNestedInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutSurveyInput, Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput> | Prisma.SurveySubmissionCreateWithoutSurveyInput[] | Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput[];
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutSurveyInput | Prisma.SurveySubmissionCreateOrConnectWithoutSurveyInput[];
    upsert?: Prisma.SurveySubmissionUpsertWithWhereUniqueWithoutSurveyInput | Prisma.SurveySubmissionUpsertWithWhereUniqueWithoutSurveyInput[];
    createMany?: Prisma.SurveySubmissionCreateManySurveyInputEnvelope;
    set?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    disconnect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    delete?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    connect?: Prisma.SurveySubmissionWhereUniqueInput | Prisma.SurveySubmissionWhereUniqueInput[];
    update?: Prisma.SurveySubmissionUpdateWithWhereUniqueWithoutSurveyInput | Prisma.SurveySubmissionUpdateWithWhereUniqueWithoutSurveyInput[];
    updateMany?: Prisma.SurveySubmissionUpdateManyWithWhereWithoutSurveyInput | Prisma.SurveySubmissionUpdateManyWithWhereWithoutSurveyInput[];
    deleteMany?: Prisma.SurveySubmissionScalarWhereInput | Prisma.SurveySubmissionScalarWhereInput[];
};
export type SurveySubmissionCreateNestedOneWithoutAnswersInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutAnswersInput, Prisma.SurveySubmissionUncheckedCreateWithoutAnswersInput>;
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutAnswersInput;
    connect?: Prisma.SurveySubmissionWhereUniqueInput;
};
export type SurveySubmissionUpdateOneRequiredWithoutAnswersNestedInput = {
    create?: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutAnswersInput, Prisma.SurveySubmissionUncheckedCreateWithoutAnswersInput>;
    connectOrCreate?: Prisma.SurveySubmissionCreateOrConnectWithoutAnswersInput;
    upsert?: Prisma.SurveySubmissionUpsertWithoutAnswersInput;
    connect?: Prisma.SurveySubmissionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SurveySubmissionUpdateToOneWithWhereWithoutAnswersInput, Prisma.SurveySubmissionUpdateWithoutAnswersInput>, Prisma.SurveySubmissionUncheckedUpdateWithoutAnswersInput>;
};
export type SurveySubmissionCreateWithoutOfficerInput = {
    submittedAt?: Date | string;
    survey: Prisma.SurveyCreateNestedOneWithoutSubmissionsInput;
    answers?: Prisma.SubmissionAnswerCreateNestedManyWithoutSubmissionInput;
};
export type SurveySubmissionUncheckedCreateWithoutOfficerInput = {
    id?: number;
    surveyId: number;
    submittedAt?: Date | string;
    answers?: Prisma.SubmissionAnswerUncheckedCreateNestedManyWithoutSubmissionInput;
};
export type SurveySubmissionCreateOrConnectWithoutOfficerInput = {
    where: Prisma.SurveySubmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutOfficerInput, Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput>;
};
export type SurveySubmissionCreateManyOfficerInputEnvelope = {
    data: Prisma.SurveySubmissionCreateManyOfficerInput | Prisma.SurveySubmissionCreateManyOfficerInput[];
    skipDuplicates?: boolean;
};
export type SurveySubmissionUpsertWithWhereUniqueWithoutOfficerInput = {
    where: Prisma.SurveySubmissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.SurveySubmissionUpdateWithoutOfficerInput, Prisma.SurveySubmissionUncheckedUpdateWithoutOfficerInput>;
    create: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutOfficerInput, Prisma.SurveySubmissionUncheckedCreateWithoutOfficerInput>;
};
export type SurveySubmissionUpdateWithWhereUniqueWithoutOfficerInput = {
    where: Prisma.SurveySubmissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.SurveySubmissionUpdateWithoutOfficerInput, Prisma.SurveySubmissionUncheckedUpdateWithoutOfficerInput>;
};
export type SurveySubmissionUpdateManyWithWhereWithoutOfficerInput = {
    where: Prisma.SurveySubmissionScalarWhereInput;
    data: Prisma.XOR<Prisma.SurveySubmissionUpdateManyMutationInput, Prisma.SurveySubmissionUncheckedUpdateManyWithoutOfficerInput>;
};
export type SurveySubmissionScalarWhereInput = {
    AND?: Prisma.SurveySubmissionScalarWhereInput | Prisma.SurveySubmissionScalarWhereInput[];
    OR?: Prisma.SurveySubmissionScalarWhereInput[];
    NOT?: Prisma.SurveySubmissionScalarWhereInput | Prisma.SurveySubmissionScalarWhereInput[];
    id?: Prisma.IntFilter<"SurveySubmission"> | number;
    surveyId?: Prisma.IntFilter<"SurveySubmission"> | number;
    officerId?: Prisma.IntFilter<"SurveySubmission"> | number;
    submittedAt?: Prisma.DateTimeFilter<"SurveySubmission"> | Date | string;
};
export type SurveySubmissionCreateWithoutSurveyInput = {
    submittedAt?: Date | string;
    officer: Prisma.UserCreateNestedOneWithoutSubmissionsInput;
    answers?: Prisma.SubmissionAnswerCreateNestedManyWithoutSubmissionInput;
};
export type SurveySubmissionUncheckedCreateWithoutSurveyInput = {
    id?: number;
    officerId: number;
    submittedAt?: Date | string;
    answers?: Prisma.SubmissionAnswerUncheckedCreateNestedManyWithoutSubmissionInput;
};
export type SurveySubmissionCreateOrConnectWithoutSurveyInput = {
    where: Prisma.SurveySubmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutSurveyInput, Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput>;
};
export type SurveySubmissionCreateManySurveyInputEnvelope = {
    data: Prisma.SurveySubmissionCreateManySurveyInput | Prisma.SurveySubmissionCreateManySurveyInput[];
    skipDuplicates?: boolean;
};
export type SurveySubmissionUpsertWithWhereUniqueWithoutSurveyInput = {
    where: Prisma.SurveySubmissionWhereUniqueInput;
    update: Prisma.XOR<Prisma.SurveySubmissionUpdateWithoutSurveyInput, Prisma.SurveySubmissionUncheckedUpdateWithoutSurveyInput>;
    create: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutSurveyInput, Prisma.SurveySubmissionUncheckedCreateWithoutSurveyInput>;
};
export type SurveySubmissionUpdateWithWhereUniqueWithoutSurveyInput = {
    where: Prisma.SurveySubmissionWhereUniqueInput;
    data: Prisma.XOR<Prisma.SurveySubmissionUpdateWithoutSurveyInput, Prisma.SurveySubmissionUncheckedUpdateWithoutSurveyInput>;
};
export type SurveySubmissionUpdateManyWithWhereWithoutSurveyInput = {
    where: Prisma.SurveySubmissionScalarWhereInput;
    data: Prisma.XOR<Prisma.SurveySubmissionUpdateManyMutationInput, Prisma.SurveySubmissionUncheckedUpdateManyWithoutSurveyInput>;
};
export type SurveySubmissionCreateWithoutAnswersInput = {
    submittedAt?: Date | string;
    survey: Prisma.SurveyCreateNestedOneWithoutSubmissionsInput;
    officer: Prisma.UserCreateNestedOneWithoutSubmissionsInput;
};
export type SurveySubmissionUncheckedCreateWithoutAnswersInput = {
    id?: number;
    surveyId: number;
    officerId: number;
    submittedAt?: Date | string;
};
export type SurveySubmissionCreateOrConnectWithoutAnswersInput = {
    where: Prisma.SurveySubmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutAnswersInput, Prisma.SurveySubmissionUncheckedCreateWithoutAnswersInput>;
};
export type SurveySubmissionUpsertWithoutAnswersInput = {
    update: Prisma.XOR<Prisma.SurveySubmissionUpdateWithoutAnswersInput, Prisma.SurveySubmissionUncheckedUpdateWithoutAnswersInput>;
    create: Prisma.XOR<Prisma.SurveySubmissionCreateWithoutAnswersInput, Prisma.SurveySubmissionUncheckedCreateWithoutAnswersInput>;
    where?: Prisma.SurveySubmissionWhereInput;
};
export type SurveySubmissionUpdateToOneWithWhereWithoutAnswersInput = {
    where?: Prisma.SurveySubmissionWhereInput;
    data: Prisma.XOR<Prisma.SurveySubmissionUpdateWithoutAnswersInput, Prisma.SurveySubmissionUncheckedUpdateWithoutAnswersInput>;
};
export type SurveySubmissionUpdateWithoutAnswersInput = {
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    survey?: Prisma.SurveyUpdateOneRequiredWithoutSubmissionsNestedInput;
    officer?: Prisma.UserUpdateOneRequiredWithoutSubmissionsNestedInput;
};
export type SurveySubmissionUncheckedUpdateWithoutAnswersInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    officerId?: Prisma.IntFieldUpdateOperationsInput | number;
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveySubmissionCreateManyOfficerInput = {
    id?: number;
    surveyId: number;
    submittedAt?: Date | string;
};
export type SurveySubmissionUpdateWithoutOfficerInput = {
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    survey?: Prisma.SurveyUpdateOneRequiredWithoutSubmissionsNestedInput;
    answers?: Prisma.SubmissionAnswerUpdateManyWithoutSubmissionNestedInput;
};
export type SurveySubmissionUncheckedUpdateWithoutOfficerInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    answers?: Prisma.SubmissionAnswerUncheckedUpdateManyWithoutSubmissionNestedInput;
};
export type SurveySubmissionUncheckedUpdateManyWithoutOfficerInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveySubmissionCreateManySurveyInput = {
    id?: number;
    officerId: number;
    submittedAt?: Date | string;
};
export type SurveySubmissionUpdateWithoutSurveyInput = {
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    officer?: Prisma.UserUpdateOneRequiredWithoutSubmissionsNestedInput;
    answers?: Prisma.SubmissionAnswerUpdateManyWithoutSubmissionNestedInput;
};
export type SurveySubmissionUncheckedUpdateWithoutSurveyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    officerId?: Prisma.IntFieldUpdateOperationsInput | number;
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    answers?: Prisma.SubmissionAnswerUncheckedUpdateManyWithoutSubmissionNestedInput;
};
export type SurveySubmissionUncheckedUpdateManyWithoutSurveyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    officerId?: Prisma.IntFieldUpdateOperationsInput | number;
    submittedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveySubmissionCountOutputType = {
    answers: number;
};
export type SurveySubmissionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    answers?: boolean | SurveySubmissionCountOutputTypeCountAnswersArgs;
};
export type SurveySubmissionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionCountOutputTypeSelect<ExtArgs> | null;
};
export type SurveySubmissionCountOutputTypeCountAnswersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubmissionAnswerWhereInput;
};
export type SurveySubmissionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    surveyId?: boolean;
    officerId?: boolean;
    submittedAt?: boolean;
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
    officer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    answers?: boolean | Prisma.SurveySubmission$answersArgs<ExtArgs>;
    _count?: boolean | Prisma.SurveySubmissionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["surveySubmission"]>;
export type SurveySubmissionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    surveyId?: boolean;
    officerId?: boolean;
    submittedAt?: boolean;
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
    officer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["surveySubmission"]>;
export type SurveySubmissionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    surveyId?: boolean;
    officerId?: boolean;
    submittedAt?: boolean;
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
    officer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["surveySubmission"]>;
export type SurveySubmissionSelectScalar = {
    id?: boolean;
    surveyId?: boolean;
    officerId?: boolean;
    submittedAt?: boolean;
};
export type SurveySubmissionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "surveyId" | "officerId" | "submittedAt", ExtArgs["result"]["surveySubmission"]>;
export type SurveySubmissionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
    officer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    answers?: boolean | Prisma.SurveySubmission$answersArgs<ExtArgs>;
    _count?: boolean | Prisma.SurveySubmissionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SurveySubmissionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
    officer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type SurveySubmissionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
    officer?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $SurveySubmissionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SurveySubmission";
    objects: {
        survey: Prisma.$SurveyPayload<ExtArgs>;
        officer: Prisma.$UserPayload<ExtArgs>;
        answers: Prisma.$SubmissionAnswerPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        surveyId: number;
        officerId: number;
        submittedAt: Date;
    }, ExtArgs["result"]["surveySubmission"]>;
    composites: {};
};
export type SurveySubmissionGetPayload<S extends boolean | null | undefined | SurveySubmissionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload, S>;
export type SurveySubmissionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SurveySubmissionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SurveySubmissionCountAggregateInputType | true;
};
export interface SurveySubmissionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SurveySubmission'];
        meta: {
            name: 'SurveySubmission';
        };
    };
    findUnique<T extends SurveySubmissionFindUniqueArgs>(args: Prisma.SelectSubset<T, SurveySubmissionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SurveySubmissionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SurveySubmissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SurveySubmissionFindFirstArgs>(args?: Prisma.SelectSubset<T, SurveySubmissionFindFirstArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SurveySubmissionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SurveySubmissionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SurveySubmissionFindManyArgs>(args?: Prisma.SelectSubset<T, SurveySubmissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SurveySubmissionCreateArgs>(args: Prisma.SelectSubset<T, SurveySubmissionCreateArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SurveySubmissionCreateManyArgs>(args?: Prisma.SelectSubset<T, SurveySubmissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SurveySubmissionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SurveySubmissionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SurveySubmissionDeleteArgs>(args: Prisma.SelectSubset<T, SurveySubmissionDeleteArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SurveySubmissionUpdateArgs>(args: Prisma.SelectSubset<T, SurveySubmissionUpdateArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SurveySubmissionDeleteManyArgs>(args?: Prisma.SelectSubset<T, SurveySubmissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SurveySubmissionUpdateManyArgs>(args: Prisma.SelectSubset<T, SurveySubmissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SurveySubmissionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SurveySubmissionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SurveySubmissionUpsertArgs>(args: Prisma.SelectSubset<T, SurveySubmissionUpsertArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SurveySubmissionCountArgs>(args?: Prisma.Subset<T, SurveySubmissionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SurveySubmissionCountAggregateOutputType> : number>;
    aggregate<T extends SurveySubmissionAggregateArgs>(args: Prisma.Subset<T, SurveySubmissionAggregateArgs>): Prisma.PrismaPromise<GetSurveySubmissionAggregateType<T>>;
    groupBy<T extends SurveySubmissionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SurveySubmissionGroupByArgs['orderBy'];
    } : {
        orderBy?: SurveySubmissionGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SurveySubmissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSurveySubmissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SurveySubmissionFieldRefs;
}
export interface Prisma__SurveySubmissionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    survey<T extends Prisma.SurveyDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SurveyDefaultArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    officer<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    answers<T extends Prisma.SurveySubmission$answersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SurveySubmission$answersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SurveySubmissionFieldRefs {
    readonly id: Prisma.FieldRef<"SurveySubmission", 'Int'>;
    readonly surveyId: Prisma.FieldRef<"SurveySubmission", 'Int'>;
    readonly officerId: Prisma.FieldRef<"SurveySubmission", 'Int'>;
    readonly submittedAt: Prisma.FieldRef<"SurveySubmission", 'DateTime'>;
}
export type SurveySubmissionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    where: Prisma.SurveySubmissionWhereUniqueInput;
};
export type SurveySubmissionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    where: Prisma.SurveySubmissionWhereUniqueInput;
};
export type SurveySubmissionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    where?: Prisma.SurveySubmissionWhereInput;
    orderBy?: Prisma.SurveySubmissionOrderByWithRelationInput | Prisma.SurveySubmissionOrderByWithRelationInput[];
    cursor?: Prisma.SurveySubmissionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SurveySubmissionScalarFieldEnum | Prisma.SurveySubmissionScalarFieldEnum[];
};
export type SurveySubmissionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    where?: Prisma.SurveySubmissionWhereInput;
    orderBy?: Prisma.SurveySubmissionOrderByWithRelationInput | Prisma.SurveySubmissionOrderByWithRelationInput[];
    cursor?: Prisma.SurveySubmissionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SurveySubmissionScalarFieldEnum | Prisma.SurveySubmissionScalarFieldEnum[];
};
export type SurveySubmissionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    where?: Prisma.SurveySubmissionWhereInput;
    orderBy?: Prisma.SurveySubmissionOrderByWithRelationInput | Prisma.SurveySubmissionOrderByWithRelationInput[];
    cursor?: Prisma.SurveySubmissionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SurveySubmissionScalarFieldEnum | Prisma.SurveySubmissionScalarFieldEnum[];
};
export type SurveySubmissionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveySubmissionCreateInput, Prisma.SurveySubmissionUncheckedCreateInput>;
};
export type SurveySubmissionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SurveySubmissionCreateManyInput | Prisma.SurveySubmissionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SurveySubmissionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    data: Prisma.SurveySubmissionCreateManyInput | Prisma.SurveySubmissionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SurveySubmissionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SurveySubmissionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveySubmissionUpdateInput, Prisma.SurveySubmissionUncheckedUpdateInput>;
    where: Prisma.SurveySubmissionWhereUniqueInput;
};
export type SurveySubmissionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SurveySubmissionUpdateManyMutationInput, Prisma.SurveySubmissionUncheckedUpdateManyInput>;
    where?: Prisma.SurveySubmissionWhereInput;
    limit?: number;
};
export type SurveySubmissionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveySubmissionUpdateManyMutationInput, Prisma.SurveySubmissionUncheckedUpdateManyInput>;
    where?: Prisma.SurveySubmissionWhereInput;
    limit?: number;
    include?: Prisma.SurveySubmissionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SurveySubmissionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    where: Prisma.SurveySubmissionWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveySubmissionCreateInput, Prisma.SurveySubmissionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SurveySubmissionUpdateInput, Prisma.SurveySubmissionUncheckedUpdateInput>;
};
export type SurveySubmissionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
    where: Prisma.SurveySubmissionWhereUniqueInput;
};
export type SurveySubmissionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveySubmissionWhereInput;
    limit?: number;
};
export type SurveySubmission$answersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelect<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    include?: Prisma.SubmissionAnswerInclude<ExtArgs> | null;
    where?: Prisma.SubmissionAnswerWhereInput;
    orderBy?: Prisma.SubmissionAnswerOrderByWithRelationInput | Prisma.SubmissionAnswerOrderByWithRelationInput[];
    cursor?: Prisma.SubmissionAnswerWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SubmissionAnswerScalarFieldEnum | Prisma.SubmissionAnswerScalarFieldEnum[];
};
export type SurveySubmissionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySubmissionSelect<ExtArgs> | null;
    omit?: Prisma.SurveySubmissionOmit<ExtArgs> | null;
    include?: Prisma.SurveySubmissionInclude<ExtArgs> | null;
};
export {};
