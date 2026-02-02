import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SubmissionAnswerModel = runtime.Types.Result.DefaultSelection<Prisma.$SubmissionAnswerPayload>;
export type AggregateSubmissionAnswer = {
    _count: SubmissionAnswerCountAggregateOutputType | null;
    _avg: SubmissionAnswerAvgAggregateOutputType | null;
    _sum: SubmissionAnswerSumAggregateOutputType | null;
    _min: SubmissionAnswerMinAggregateOutputType | null;
    _max: SubmissionAnswerMaxAggregateOutputType | null;
};
export type SubmissionAnswerAvgAggregateOutputType = {
    id: number | null;
    submissionId: number | null;
    fieldId: number | null;
};
export type SubmissionAnswerSumAggregateOutputType = {
    id: number | null;
    submissionId: number | null;
    fieldId: number | null;
};
export type SubmissionAnswerMinAggregateOutputType = {
    id: number | null;
    submissionId: number | null;
    fieldId: number | null;
    value: string | null;
};
export type SubmissionAnswerMaxAggregateOutputType = {
    id: number | null;
    submissionId: number | null;
    fieldId: number | null;
    value: string | null;
};
export type SubmissionAnswerCountAggregateOutputType = {
    id: number;
    submissionId: number;
    fieldId: number;
    value: number;
    _all: number;
};
export type SubmissionAnswerAvgAggregateInputType = {
    id?: true;
    submissionId?: true;
    fieldId?: true;
};
export type SubmissionAnswerSumAggregateInputType = {
    id?: true;
    submissionId?: true;
    fieldId?: true;
};
export type SubmissionAnswerMinAggregateInputType = {
    id?: true;
    submissionId?: true;
    fieldId?: true;
    value?: true;
};
export type SubmissionAnswerMaxAggregateInputType = {
    id?: true;
    submissionId?: true;
    fieldId?: true;
    value?: true;
};
export type SubmissionAnswerCountAggregateInputType = {
    id?: true;
    submissionId?: true;
    fieldId?: true;
    value?: true;
    _all?: true;
};
export type SubmissionAnswerAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubmissionAnswerWhereInput;
    orderBy?: Prisma.SubmissionAnswerOrderByWithRelationInput | Prisma.SubmissionAnswerOrderByWithRelationInput[];
    cursor?: Prisma.SubmissionAnswerWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SubmissionAnswerCountAggregateInputType;
    _avg?: SubmissionAnswerAvgAggregateInputType;
    _sum?: SubmissionAnswerSumAggregateInputType;
    _min?: SubmissionAnswerMinAggregateInputType;
    _max?: SubmissionAnswerMaxAggregateInputType;
};
export type GetSubmissionAnswerAggregateType<T extends SubmissionAnswerAggregateArgs> = {
    [P in keyof T & keyof AggregateSubmissionAnswer]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSubmissionAnswer[P]> : Prisma.GetScalarType<T[P], AggregateSubmissionAnswer[P]>;
};
export type SubmissionAnswerGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubmissionAnswerWhereInput;
    orderBy?: Prisma.SubmissionAnswerOrderByWithAggregationInput | Prisma.SubmissionAnswerOrderByWithAggregationInput[];
    by: Prisma.SubmissionAnswerScalarFieldEnum[] | Prisma.SubmissionAnswerScalarFieldEnum;
    having?: Prisma.SubmissionAnswerScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SubmissionAnswerCountAggregateInputType | true;
    _avg?: SubmissionAnswerAvgAggregateInputType;
    _sum?: SubmissionAnswerSumAggregateInputType;
    _min?: SubmissionAnswerMinAggregateInputType;
    _max?: SubmissionAnswerMaxAggregateInputType;
};
export type SubmissionAnswerGroupByOutputType = {
    id: number;
    submissionId: number;
    fieldId: number;
    value: string;
    _count: SubmissionAnswerCountAggregateOutputType | null;
    _avg: SubmissionAnswerAvgAggregateOutputType | null;
    _sum: SubmissionAnswerSumAggregateOutputType | null;
    _min: SubmissionAnswerMinAggregateOutputType | null;
    _max: SubmissionAnswerMaxAggregateOutputType | null;
};
type GetSubmissionAnswerGroupByPayload<T extends SubmissionAnswerGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SubmissionAnswerGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SubmissionAnswerGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SubmissionAnswerGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SubmissionAnswerGroupByOutputType[P]>;
}>>;
export type SubmissionAnswerWhereInput = {
    AND?: Prisma.SubmissionAnswerWhereInput | Prisma.SubmissionAnswerWhereInput[];
    OR?: Prisma.SubmissionAnswerWhereInput[];
    NOT?: Prisma.SubmissionAnswerWhereInput | Prisma.SubmissionAnswerWhereInput[];
    id?: Prisma.IntFilter<"SubmissionAnswer"> | number;
    submissionId?: Prisma.IntFilter<"SubmissionAnswer"> | number;
    fieldId?: Prisma.IntFilter<"SubmissionAnswer"> | number;
    value?: Prisma.StringFilter<"SubmissionAnswer"> | string;
    submission?: Prisma.XOR<Prisma.SurveySubmissionScalarRelationFilter, Prisma.SurveySubmissionWhereInput>;
    field?: Prisma.XOR<Prisma.SurveyFieldScalarRelationFilter, Prisma.SurveyFieldWhereInput>;
};
export type SubmissionAnswerOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    submissionId?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
    submission?: Prisma.SurveySubmissionOrderByWithRelationInput;
    field?: Prisma.SurveyFieldOrderByWithRelationInput;
};
export type SubmissionAnswerWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.SubmissionAnswerWhereInput | Prisma.SubmissionAnswerWhereInput[];
    OR?: Prisma.SubmissionAnswerWhereInput[];
    NOT?: Prisma.SubmissionAnswerWhereInput | Prisma.SubmissionAnswerWhereInput[];
    submissionId?: Prisma.IntFilter<"SubmissionAnswer"> | number;
    fieldId?: Prisma.IntFilter<"SubmissionAnswer"> | number;
    value?: Prisma.StringFilter<"SubmissionAnswer"> | string;
    submission?: Prisma.XOR<Prisma.SurveySubmissionScalarRelationFilter, Prisma.SurveySubmissionWhereInput>;
    field?: Prisma.XOR<Prisma.SurveyFieldScalarRelationFilter, Prisma.SurveyFieldWhereInput>;
}, "id">;
export type SubmissionAnswerOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    submissionId?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
    _count?: Prisma.SubmissionAnswerCountOrderByAggregateInput;
    _avg?: Prisma.SubmissionAnswerAvgOrderByAggregateInput;
    _max?: Prisma.SubmissionAnswerMaxOrderByAggregateInput;
    _min?: Prisma.SubmissionAnswerMinOrderByAggregateInput;
    _sum?: Prisma.SubmissionAnswerSumOrderByAggregateInput;
};
export type SubmissionAnswerScalarWhereWithAggregatesInput = {
    AND?: Prisma.SubmissionAnswerScalarWhereWithAggregatesInput | Prisma.SubmissionAnswerScalarWhereWithAggregatesInput[];
    OR?: Prisma.SubmissionAnswerScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SubmissionAnswerScalarWhereWithAggregatesInput | Prisma.SubmissionAnswerScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"SubmissionAnswer"> | number;
    submissionId?: Prisma.IntWithAggregatesFilter<"SubmissionAnswer"> | number;
    fieldId?: Prisma.IntWithAggregatesFilter<"SubmissionAnswer"> | number;
    value?: Prisma.StringWithAggregatesFilter<"SubmissionAnswer"> | string;
};
export type SubmissionAnswerCreateInput = {
    value: string;
    submission: Prisma.SurveySubmissionCreateNestedOneWithoutAnswersInput;
    field: Prisma.SurveyFieldCreateNestedOneWithoutAnswersInput;
};
export type SubmissionAnswerUncheckedCreateInput = {
    id?: number;
    submissionId: number;
    fieldId: number;
    value: string;
};
export type SubmissionAnswerUpdateInput = {
    value?: Prisma.StringFieldUpdateOperationsInput | string;
    submission?: Prisma.SurveySubmissionUpdateOneRequiredWithoutAnswersNestedInput;
    field?: Prisma.SurveyFieldUpdateOneRequiredWithoutAnswersNestedInput;
};
export type SubmissionAnswerUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    submissionId?: Prisma.IntFieldUpdateOperationsInput | number;
    fieldId?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubmissionAnswerCreateManyInput = {
    id?: number;
    submissionId: number;
    fieldId: number;
    value: string;
};
export type SubmissionAnswerUpdateManyMutationInput = {
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubmissionAnswerUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    submissionId?: Prisma.IntFieldUpdateOperationsInput | number;
    fieldId?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubmissionAnswerListRelationFilter = {
    every?: Prisma.SubmissionAnswerWhereInput;
    some?: Prisma.SubmissionAnswerWhereInput;
    none?: Prisma.SubmissionAnswerWhereInput;
};
export type SubmissionAnswerOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SubmissionAnswerCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    submissionId?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type SubmissionAnswerAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    submissionId?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
};
export type SubmissionAnswerMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    submissionId?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type SubmissionAnswerMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    submissionId?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type SubmissionAnswerSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    submissionId?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
};
export type SubmissionAnswerCreateNestedManyWithoutFieldInput = {
    create?: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutFieldInput, Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput> | Prisma.SubmissionAnswerCreateWithoutFieldInput[] | Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput[];
    connectOrCreate?: Prisma.SubmissionAnswerCreateOrConnectWithoutFieldInput | Prisma.SubmissionAnswerCreateOrConnectWithoutFieldInput[];
    createMany?: Prisma.SubmissionAnswerCreateManyFieldInputEnvelope;
    connect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
};
export type SubmissionAnswerUncheckedCreateNestedManyWithoutFieldInput = {
    create?: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutFieldInput, Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput> | Prisma.SubmissionAnswerCreateWithoutFieldInput[] | Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput[];
    connectOrCreate?: Prisma.SubmissionAnswerCreateOrConnectWithoutFieldInput | Prisma.SubmissionAnswerCreateOrConnectWithoutFieldInput[];
    createMany?: Prisma.SubmissionAnswerCreateManyFieldInputEnvelope;
    connect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
};
export type SubmissionAnswerUpdateManyWithoutFieldNestedInput = {
    create?: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutFieldInput, Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput> | Prisma.SubmissionAnswerCreateWithoutFieldInput[] | Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput[];
    connectOrCreate?: Prisma.SubmissionAnswerCreateOrConnectWithoutFieldInput | Prisma.SubmissionAnswerCreateOrConnectWithoutFieldInput[];
    upsert?: Prisma.SubmissionAnswerUpsertWithWhereUniqueWithoutFieldInput | Prisma.SubmissionAnswerUpsertWithWhereUniqueWithoutFieldInput[];
    createMany?: Prisma.SubmissionAnswerCreateManyFieldInputEnvelope;
    set?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    disconnect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    delete?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    connect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    update?: Prisma.SubmissionAnswerUpdateWithWhereUniqueWithoutFieldInput | Prisma.SubmissionAnswerUpdateWithWhereUniqueWithoutFieldInput[];
    updateMany?: Prisma.SubmissionAnswerUpdateManyWithWhereWithoutFieldInput | Prisma.SubmissionAnswerUpdateManyWithWhereWithoutFieldInput[];
    deleteMany?: Prisma.SubmissionAnswerScalarWhereInput | Prisma.SubmissionAnswerScalarWhereInput[];
};
export type SubmissionAnswerUncheckedUpdateManyWithoutFieldNestedInput = {
    create?: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutFieldInput, Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput> | Prisma.SubmissionAnswerCreateWithoutFieldInput[] | Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput[];
    connectOrCreate?: Prisma.SubmissionAnswerCreateOrConnectWithoutFieldInput | Prisma.SubmissionAnswerCreateOrConnectWithoutFieldInput[];
    upsert?: Prisma.SubmissionAnswerUpsertWithWhereUniqueWithoutFieldInput | Prisma.SubmissionAnswerUpsertWithWhereUniqueWithoutFieldInput[];
    createMany?: Prisma.SubmissionAnswerCreateManyFieldInputEnvelope;
    set?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    disconnect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    delete?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    connect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    update?: Prisma.SubmissionAnswerUpdateWithWhereUniqueWithoutFieldInput | Prisma.SubmissionAnswerUpdateWithWhereUniqueWithoutFieldInput[];
    updateMany?: Prisma.SubmissionAnswerUpdateManyWithWhereWithoutFieldInput | Prisma.SubmissionAnswerUpdateManyWithWhereWithoutFieldInput[];
    deleteMany?: Prisma.SubmissionAnswerScalarWhereInput | Prisma.SubmissionAnswerScalarWhereInput[];
};
export type SubmissionAnswerCreateNestedManyWithoutSubmissionInput = {
    create?: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutSubmissionInput, Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput> | Prisma.SubmissionAnswerCreateWithoutSubmissionInput[] | Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput[];
    connectOrCreate?: Prisma.SubmissionAnswerCreateOrConnectWithoutSubmissionInput | Prisma.SubmissionAnswerCreateOrConnectWithoutSubmissionInput[];
    createMany?: Prisma.SubmissionAnswerCreateManySubmissionInputEnvelope;
    connect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
};
export type SubmissionAnswerUncheckedCreateNestedManyWithoutSubmissionInput = {
    create?: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutSubmissionInput, Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput> | Prisma.SubmissionAnswerCreateWithoutSubmissionInput[] | Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput[];
    connectOrCreate?: Prisma.SubmissionAnswerCreateOrConnectWithoutSubmissionInput | Prisma.SubmissionAnswerCreateOrConnectWithoutSubmissionInput[];
    createMany?: Prisma.SubmissionAnswerCreateManySubmissionInputEnvelope;
    connect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
};
export type SubmissionAnswerUpdateManyWithoutSubmissionNestedInput = {
    create?: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutSubmissionInput, Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput> | Prisma.SubmissionAnswerCreateWithoutSubmissionInput[] | Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput[];
    connectOrCreate?: Prisma.SubmissionAnswerCreateOrConnectWithoutSubmissionInput | Prisma.SubmissionAnswerCreateOrConnectWithoutSubmissionInput[];
    upsert?: Prisma.SubmissionAnswerUpsertWithWhereUniqueWithoutSubmissionInput | Prisma.SubmissionAnswerUpsertWithWhereUniqueWithoutSubmissionInput[];
    createMany?: Prisma.SubmissionAnswerCreateManySubmissionInputEnvelope;
    set?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    disconnect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    delete?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    connect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    update?: Prisma.SubmissionAnswerUpdateWithWhereUniqueWithoutSubmissionInput | Prisma.SubmissionAnswerUpdateWithWhereUniqueWithoutSubmissionInput[];
    updateMany?: Prisma.SubmissionAnswerUpdateManyWithWhereWithoutSubmissionInput | Prisma.SubmissionAnswerUpdateManyWithWhereWithoutSubmissionInput[];
    deleteMany?: Prisma.SubmissionAnswerScalarWhereInput | Prisma.SubmissionAnswerScalarWhereInput[];
};
export type SubmissionAnswerUncheckedUpdateManyWithoutSubmissionNestedInput = {
    create?: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutSubmissionInput, Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput> | Prisma.SubmissionAnswerCreateWithoutSubmissionInput[] | Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput[];
    connectOrCreate?: Prisma.SubmissionAnswerCreateOrConnectWithoutSubmissionInput | Prisma.SubmissionAnswerCreateOrConnectWithoutSubmissionInput[];
    upsert?: Prisma.SubmissionAnswerUpsertWithWhereUniqueWithoutSubmissionInput | Prisma.SubmissionAnswerUpsertWithWhereUniqueWithoutSubmissionInput[];
    createMany?: Prisma.SubmissionAnswerCreateManySubmissionInputEnvelope;
    set?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    disconnect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    delete?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    connect?: Prisma.SubmissionAnswerWhereUniqueInput | Prisma.SubmissionAnswerWhereUniqueInput[];
    update?: Prisma.SubmissionAnswerUpdateWithWhereUniqueWithoutSubmissionInput | Prisma.SubmissionAnswerUpdateWithWhereUniqueWithoutSubmissionInput[];
    updateMany?: Prisma.SubmissionAnswerUpdateManyWithWhereWithoutSubmissionInput | Prisma.SubmissionAnswerUpdateManyWithWhereWithoutSubmissionInput[];
    deleteMany?: Prisma.SubmissionAnswerScalarWhereInput | Prisma.SubmissionAnswerScalarWhereInput[];
};
export type SubmissionAnswerCreateWithoutFieldInput = {
    value: string;
    submission: Prisma.SurveySubmissionCreateNestedOneWithoutAnswersInput;
};
export type SubmissionAnswerUncheckedCreateWithoutFieldInput = {
    id?: number;
    submissionId: number;
    value: string;
};
export type SubmissionAnswerCreateOrConnectWithoutFieldInput = {
    where: Prisma.SubmissionAnswerWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutFieldInput, Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput>;
};
export type SubmissionAnswerCreateManyFieldInputEnvelope = {
    data: Prisma.SubmissionAnswerCreateManyFieldInput | Prisma.SubmissionAnswerCreateManyFieldInput[];
    skipDuplicates?: boolean;
};
export type SubmissionAnswerUpsertWithWhereUniqueWithoutFieldInput = {
    where: Prisma.SubmissionAnswerWhereUniqueInput;
    update: Prisma.XOR<Prisma.SubmissionAnswerUpdateWithoutFieldInput, Prisma.SubmissionAnswerUncheckedUpdateWithoutFieldInput>;
    create: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutFieldInput, Prisma.SubmissionAnswerUncheckedCreateWithoutFieldInput>;
};
export type SubmissionAnswerUpdateWithWhereUniqueWithoutFieldInput = {
    where: Prisma.SubmissionAnswerWhereUniqueInput;
    data: Prisma.XOR<Prisma.SubmissionAnswerUpdateWithoutFieldInput, Prisma.SubmissionAnswerUncheckedUpdateWithoutFieldInput>;
};
export type SubmissionAnswerUpdateManyWithWhereWithoutFieldInput = {
    where: Prisma.SubmissionAnswerScalarWhereInput;
    data: Prisma.XOR<Prisma.SubmissionAnswerUpdateManyMutationInput, Prisma.SubmissionAnswerUncheckedUpdateManyWithoutFieldInput>;
};
export type SubmissionAnswerScalarWhereInput = {
    AND?: Prisma.SubmissionAnswerScalarWhereInput | Prisma.SubmissionAnswerScalarWhereInput[];
    OR?: Prisma.SubmissionAnswerScalarWhereInput[];
    NOT?: Prisma.SubmissionAnswerScalarWhereInput | Prisma.SubmissionAnswerScalarWhereInput[];
    id?: Prisma.IntFilter<"SubmissionAnswer"> | number;
    submissionId?: Prisma.IntFilter<"SubmissionAnswer"> | number;
    fieldId?: Prisma.IntFilter<"SubmissionAnswer"> | number;
    value?: Prisma.StringFilter<"SubmissionAnswer"> | string;
};
export type SubmissionAnswerCreateWithoutSubmissionInput = {
    value: string;
    field: Prisma.SurveyFieldCreateNestedOneWithoutAnswersInput;
};
export type SubmissionAnswerUncheckedCreateWithoutSubmissionInput = {
    id?: number;
    fieldId: number;
    value: string;
};
export type SubmissionAnswerCreateOrConnectWithoutSubmissionInput = {
    where: Prisma.SubmissionAnswerWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutSubmissionInput, Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput>;
};
export type SubmissionAnswerCreateManySubmissionInputEnvelope = {
    data: Prisma.SubmissionAnswerCreateManySubmissionInput | Prisma.SubmissionAnswerCreateManySubmissionInput[];
    skipDuplicates?: boolean;
};
export type SubmissionAnswerUpsertWithWhereUniqueWithoutSubmissionInput = {
    where: Prisma.SubmissionAnswerWhereUniqueInput;
    update: Prisma.XOR<Prisma.SubmissionAnswerUpdateWithoutSubmissionInput, Prisma.SubmissionAnswerUncheckedUpdateWithoutSubmissionInput>;
    create: Prisma.XOR<Prisma.SubmissionAnswerCreateWithoutSubmissionInput, Prisma.SubmissionAnswerUncheckedCreateWithoutSubmissionInput>;
};
export type SubmissionAnswerUpdateWithWhereUniqueWithoutSubmissionInput = {
    where: Prisma.SubmissionAnswerWhereUniqueInput;
    data: Prisma.XOR<Prisma.SubmissionAnswerUpdateWithoutSubmissionInput, Prisma.SubmissionAnswerUncheckedUpdateWithoutSubmissionInput>;
};
export type SubmissionAnswerUpdateManyWithWhereWithoutSubmissionInput = {
    where: Prisma.SubmissionAnswerScalarWhereInput;
    data: Prisma.XOR<Prisma.SubmissionAnswerUpdateManyMutationInput, Prisma.SubmissionAnswerUncheckedUpdateManyWithoutSubmissionInput>;
};
export type SubmissionAnswerCreateManyFieldInput = {
    id?: number;
    submissionId: number;
    value: string;
};
export type SubmissionAnswerUpdateWithoutFieldInput = {
    value?: Prisma.StringFieldUpdateOperationsInput | string;
    submission?: Prisma.SurveySubmissionUpdateOneRequiredWithoutAnswersNestedInput;
};
export type SubmissionAnswerUncheckedUpdateWithoutFieldInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    submissionId?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubmissionAnswerUncheckedUpdateManyWithoutFieldInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    submissionId?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubmissionAnswerCreateManySubmissionInput = {
    id?: number;
    fieldId: number;
    value: string;
};
export type SubmissionAnswerUpdateWithoutSubmissionInput = {
    value?: Prisma.StringFieldUpdateOperationsInput | string;
    field?: Prisma.SurveyFieldUpdateOneRequiredWithoutAnswersNestedInput;
};
export type SubmissionAnswerUncheckedUpdateWithoutSubmissionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fieldId?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubmissionAnswerUncheckedUpdateManyWithoutSubmissionInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fieldId?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SubmissionAnswerSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    submissionId?: boolean;
    fieldId?: boolean;
    value?: boolean;
    submission?: boolean | Prisma.SurveySubmissionDefaultArgs<ExtArgs>;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["submissionAnswer"]>;
export type SubmissionAnswerSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    submissionId?: boolean;
    fieldId?: boolean;
    value?: boolean;
    submission?: boolean | Prisma.SurveySubmissionDefaultArgs<ExtArgs>;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["submissionAnswer"]>;
export type SubmissionAnswerSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    submissionId?: boolean;
    fieldId?: boolean;
    value?: boolean;
    submission?: boolean | Prisma.SurveySubmissionDefaultArgs<ExtArgs>;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["submissionAnswer"]>;
export type SubmissionAnswerSelectScalar = {
    id?: boolean;
    submissionId?: boolean;
    fieldId?: boolean;
    value?: boolean;
};
export type SubmissionAnswerOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "submissionId" | "fieldId" | "value", ExtArgs["result"]["submissionAnswer"]>;
export type SubmissionAnswerInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    submission?: boolean | Prisma.SurveySubmissionDefaultArgs<ExtArgs>;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
};
export type SubmissionAnswerIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    submission?: boolean | Prisma.SurveySubmissionDefaultArgs<ExtArgs>;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
};
export type SubmissionAnswerIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    submission?: boolean | Prisma.SurveySubmissionDefaultArgs<ExtArgs>;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
};
export type $SubmissionAnswerPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SubmissionAnswer";
    objects: {
        submission: Prisma.$SurveySubmissionPayload<ExtArgs>;
        field: Prisma.$SurveyFieldPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        submissionId: number;
        fieldId: number;
        value: string;
    }, ExtArgs["result"]["submissionAnswer"]>;
    composites: {};
};
export type SubmissionAnswerGetPayload<S extends boolean | null | undefined | SubmissionAnswerDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload, S>;
export type SubmissionAnswerCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SubmissionAnswerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SubmissionAnswerCountAggregateInputType | true;
};
export interface SubmissionAnswerDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SubmissionAnswer'];
        meta: {
            name: 'SubmissionAnswer';
        };
    };
    findUnique<T extends SubmissionAnswerFindUniqueArgs>(args: Prisma.SelectSubset<T, SubmissionAnswerFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SubmissionAnswerClient<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SubmissionAnswerFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SubmissionAnswerFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubmissionAnswerClient<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SubmissionAnswerFindFirstArgs>(args?: Prisma.SelectSubset<T, SubmissionAnswerFindFirstArgs<ExtArgs>>): Prisma.Prisma__SubmissionAnswerClient<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SubmissionAnswerFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SubmissionAnswerFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SubmissionAnswerClient<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SubmissionAnswerFindManyArgs>(args?: Prisma.SelectSubset<T, SubmissionAnswerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SubmissionAnswerCreateArgs>(args: Prisma.SelectSubset<T, SubmissionAnswerCreateArgs<ExtArgs>>): Prisma.Prisma__SubmissionAnswerClient<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SubmissionAnswerCreateManyArgs>(args?: Prisma.SelectSubset<T, SubmissionAnswerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SubmissionAnswerCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SubmissionAnswerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SubmissionAnswerDeleteArgs>(args: Prisma.SelectSubset<T, SubmissionAnswerDeleteArgs<ExtArgs>>): Prisma.Prisma__SubmissionAnswerClient<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SubmissionAnswerUpdateArgs>(args: Prisma.SelectSubset<T, SubmissionAnswerUpdateArgs<ExtArgs>>): Prisma.Prisma__SubmissionAnswerClient<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SubmissionAnswerDeleteManyArgs>(args?: Prisma.SelectSubset<T, SubmissionAnswerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SubmissionAnswerUpdateManyArgs>(args: Prisma.SelectSubset<T, SubmissionAnswerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SubmissionAnswerUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SubmissionAnswerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SubmissionAnswerUpsertArgs>(args: Prisma.SelectSubset<T, SubmissionAnswerUpsertArgs<ExtArgs>>): Prisma.Prisma__SubmissionAnswerClient<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SubmissionAnswerCountArgs>(args?: Prisma.Subset<T, SubmissionAnswerCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SubmissionAnswerCountAggregateOutputType> : number>;
    aggregate<T extends SubmissionAnswerAggregateArgs>(args: Prisma.Subset<T, SubmissionAnswerAggregateArgs>): Prisma.PrismaPromise<GetSubmissionAnswerAggregateType<T>>;
    groupBy<T extends SubmissionAnswerGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SubmissionAnswerGroupByArgs['orderBy'];
    } : {
        orderBy?: SubmissionAnswerGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SubmissionAnswerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSubmissionAnswerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SubmissionAnswerFieldRefs;
}
export interface Prisma__SubmissionAnswerClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    submission<T extends Prisma.SurveySubmissionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SurveySubmissionDefaultArgs<ExtArgs>>): Prisma.Prisma__SurveySubmissionClient<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    field<T extends Prisma.SurveyFieldDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SurveyFieldDefaultArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SubmissionAnswerFieldRefs {
    readonly id: Prisma.FieldRef<"SubmissionAnswer", 'Int'>;
    readonly submissionId: Prisma.FieldRef<"SubmissionAnswer", 'Int'>;
    readonly fieldId: Prisma.FieldRef<"SubmissionAnswer", 'Int'>;
    readonly value: Prisma.FieldRef<"SubmissionAnswer", 'String'>;
}
export type SubmissionAnswerFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelect<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    include?: Prisma.SubmissionAnswerInclude<ExtArgs> | null;
    where: Prisma.SubmissionAnswerWhereUniqueInput;
};
export type SubmissionAnswerFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelect<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    include?: Prisma.SubmissionAnswerInclude<ExtArgs> | null;
    where: Prisma.SubmissionAnswerWhereUniqueInput;
};
export type SubmissionAnswerFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SubmissionAnswerFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SubmissionAnswerFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SubmissionAnswerCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelect<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    include?: Prisma.SubmissionAnswerInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubmissionAnswerCreateInput, Prisma.SubmissionAnswerUncheckedCreateInput>;
};
export type SubmissionAnswerCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SubmissionAnswerCreateManyInput | Prisma.SubmissionAnswerCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SubmissionAnswerCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    data: Prisma.SubmissionAnswerCreateManyInput | Prisma.SubmissionAnswerCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SubmissionAnswerIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SubmissionAnswerUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelect<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    include?: Prisma.SubmissionAnswerInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubmissionAnswerUpdateInput, Prisma.SubmissionAnswerUncheckedUpdateInput>;
    where: Prisma.SubmissionAnswerWhereUniqueInput;
};
export type SubmissionAnswerUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SubmissionAnswerUpdateManyMutationInput, Prisma.SubmissionAnswerUncheckedUpdateManyInput>;
    where?: Prisma.SubmissionAnswerWhereInput;
    limit?: number;
};
export type SubmissionAnswerUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SubmissionAnswerUpdateManyMutationInput, Prisma.SubmissionAnswerUncheckedUpdateManyInput>;
    where?: Prisma.SubmissionAnswerWhereInput;
    limit?: number;
    include?: Prisma.SubmissionAnswerIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SubmissionAnswerUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelect<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    include?: Prisma.SubmissionAnswerInclude<ExtArgs> | null;
    where: Prisma.SubmissionAnswerWhereUniqueInput;
    create: Prisma.XOR<Prisma.SubmissionAnswerCreateInput, Prisma.SubmissionAnswerUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SubmissionAnswerUpdateInput, Prisma.SubmissionAnswerUncheckedUpdateInput>;
};
export type SubmissionAnswerDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelect<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    include?: Prisma.SubmissionAnswerInclude<ExtArgs> | null;
    where: Prisma.SubmissionAnswerWhereUniqueInput;
};
export type SubmissionAnswerDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubmissionAnswerWhereInput;
    limit?: number;
};
export type SubmissionAnswerDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SubmissionAnswerSelect<ExtArgs> | null;
    omit?: Prisma.SubmissionAnswerOmit<ExtArgs> | null;
    include?: Prisma.SubmissionAnswerInclude<ExtArgs> | null;
};
export {};
