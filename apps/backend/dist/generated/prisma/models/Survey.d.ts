import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SurveyModel = runtime.Types.Result.DefaultSelection<Prisma.$SurveyPayload>;
export type AggregateSurvey = {
    _count: SurveyCountAggregateOutputType | null;
    _avg: SurveyAvgAggregateOutputType | null;
    _sum: SurveySumAggregateOutputType | null;
    _min: SurveyMinAggregateOutputType | null;
    _max: SurveyMaxAggregateOutputType | null;
};
export type SurveyAvgAggregateOutputType = {
    id: number | null;
    createdBy: number | null;
};
export type SurveySumAggregateOutputType = {
    id: number | null;
    createdBy: number | null;
};
export type SurveyMinAggregateOutputType = {
    id: number | null;
    title: string | null;
    description: string | null;
    createdBy: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SurveyMaxAggregateOutputType = {
    id: number | null;
    title: string | null;
    description: string | null;
    createdBy: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SurveyCountAggregateOutputType = {
    id: number;
    title: number;
    description: number;
    createdBy: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SurveyAvgAggregateInputType = {
    id?: true;
    createdBy?: true;
};
export type SurveySumAggregateInputType = {
    id?: true;
    createdBy?: true;
};
export type SurveyMinAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SurveyMaxAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SurveyCountAggregateInputType = {
    id?: true;
    title?: true;
    description?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SurveyAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveyWhereInput;
    orderBy?: Prisma.SurveyOrderByWithRelationInput | Prisma.SurveyOrderByWithRelationInput[];
    cursor?: Prisma.SurveyWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SurveyCountAggregateInputType;
    _avg?: SurveyAvgAggregateInputType;
    _sum?: SurveySumAggregateInputType;
    _min?: SurveyMinAggregateInputType;
    _max?: SurveyMaxAggregateInputType;
};
export type GetSurveyAggregateType<T extends SurveyAggregateArgs> = {
    [P in keyof T & keyof AggregateSurvey]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSurvey[P]> : Prisma.GetScalarType<T[P], AggregateSurvey[P]>;
};
export type SurveyGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveyWhereInput;
    orderBy?: Prisma.SurveyOrderByWithAggregationInput | Prisma.SurveyOrderByWithAggregationInput[];
    by: Prisma.SurveyScalarFieldEnum[] | Prisma.SurveyScalarFieldEnum;
    having?: Prisma.SurveyScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SurveyCountAggregateInputType | true;
    _avg?: SurveyAvgAggregateInputType;
    _sum?: SurveySumAggregateInputType;
    _min?: SurveyMinAggregateInputType;
    _max?: SurveyMaxAggregateInputType;
};
export type SurveyGroupByOutputType = {
    id: number;
    title: string;
    description: string | null;
    createdBy: number;
    createdAt: Date;
    updatedAt: Date;
    _count: SurveyCountAggregateOutputType | null;
    _avg: SurveyAvgAggregateOutputType | null;
    _sum: SurveySumAggregateOutputType | null;
    _min: SurveyMinAggregateOutputType | null;
    _max: SurveyMaxAggregateOutputType | null;
};
type GetSurveyGroupByPayload<T extends SurveyGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SurveyGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SurveyGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SurveyGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SurveyGroupByOutputType[P]>;
}>>;
export type SurveyWhereInput = {
    AND?: Prisma.SurveyWhereInput | Prisma.SurveyWhereInput[];
    OR?: Prisma.SurveyWhereInput[];
    NOT?: Prisma.SurveyWhereInput | Prisma.SurveyWhereInput[];
    id?: Prisma.IntFilter<"Survey"> | number;
    title?: Prisma.StringFilter<"Survey"> | string;
    description?: Prisma.StringNullableFilter<"Survey"> | string | null;
    createdBy?: Prisma.IntFilter<"Survey"> | number;
    createdAt?: Prisma.DateTimeFilter<"Survey"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Survey"> | Date | string;
    admin?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    fields?: Prisma.SurveyFieldListRelationFilter;
    submissions?: Prisma.SurveySubmissionListRelationFilter;
};
export type SurveyOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    admin?: Prisma.UserOrderByWithRelationInput;
    fields?: Prisma.SurveyFieldOrderByRelationAggregateInput;
    submissions?: Prisma.SurveySubmissionOrderByRelationAggregateInput;
};
export type SurveyWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.SurveyWhereInput | Prisma.SurveyWhereInput[];
    OR?: Prisma.SurveyWhereInput[];
    NOT?: Prisma.SurveyWhereInput | Prisma.SurveyWhereInput[];
    title?: Prisma.StringFilter<"Survey"> | string;
    description?: Prisma.StringNullableFilter<"Survey"> | string | null;
    createdBy?: Prisma.IntFilter<"Survey"> | number;
    createdAt?: Prisma.DateTimeFilter<"Survey"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Survey"> | Date | string;
    admin?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    fields?: Prisma.SurveyFieldListRelationFilter;
    submissions?: Prisma.SurveySubmissionListRelationFilter;
}, "id">;
export type SurveyOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SurveyCountOrderByAggregateInput;
    _avg?: Prisma.SurveyAvgOrderByAggregateInput;
    _max?: Prisma.SurveyMaxOrderByAggregateInput;
    _min?: Prisma.SurveyMinOrderByAggregateInput;
    _sum?: Prisma.SurveySumOrderByAggregateInput;
};
export type SurveyScalarWhereWithAggregatesInput = {
    AND?: Prisma.SurveyScalarWhereWithAggregatesInput | Prisma.SurveyScalarWhereWithAggregatesInput[];
    OR?: Prisma.SurveyScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SurveyScalarWhereWithAggregatesInput | Prisma.SurveyScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Survey"> | number;
    title?: Prisma.StringWithAggregatesFilter<"Survey"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Survey"> | string | null;
    createdBy?: Prisma.IntWithAggregatesFilter<"Survey"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Survey"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Survey"> | Date | string;
};
export type SurveyCreateInput = {
    title: string;
    description?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    admin: Prisma.UserCreateNestedOneWithoutSurveysInput;
    fields?: Prisma.SurveyFieldCreateNestedManyWithoutSurveyInput;
    submissions?: Prisma.SurveySubmissionCreateNestedManyWithoutSurveyInput;
};
export type SurveyUncheckedCreateInput = {
    id?: number;
    title: string;
    description?: string | null;
    createdBy: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    fields?: Prisma.SurveyFieldUncheckedCreateNestedManyWithoutSurveyInput;
    submissions?: Prisma.SurveySubmissionUncheckedCreateNestedManyWithoutSurveyInput;
};
export type SurveyUpdateInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    admin?: Prisma.UserUpdateOneRequiredWithoutSurveysNestedInput;
    fields?: Prisma.SurveyFieldUpdateManyWithoutSurveyNestedInput;
    submissions?: Prisma.SurveySubmissionUpdateManyWithoutSurveyNestedInput;
};
export type SurveyUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdBy?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    fields?: Prisma.SurveyFieldUncheckedUpdateManyWithoutSurveyNestedInput;
    submissions?: Prisma.SurveySubmissionUncheckedUpdateManyWithoutSurveyNestedInput;
};
export type SurveyCreateManyInput = {
    id?: number;
    title: string;
    description?: string | null;
    createdBy: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SurveyUpdateManyMutationInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveyUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdBy?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveyListRelationFilter = {
    every?: Prisma.SurveyWhereInput;
    some?: Prisma.SurveyWhereInput;
    none?: Prisma.SurveyWhereInput;
};
export type SurveyOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SurveyCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SurveyAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
};
export type SurveyMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SurveyMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SurveySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
};
export type SurveyScalarRelationFilter = {
    is?: Prisma.SurveyWhereInput;
    isNot?: Prisma.SurveyWhereInput;
};
export type SurveyCreateNestedManyWithoutAdminInput = {
    create?: Prisma.XOR<Prisma.SurveyCreateWithoutAdminInput, Prisma.SurveyUncheckedCreateWithoutAdminInput> | Prisma.SurveyCreateWithoutAdminInput[] | Prisma.SurveyUncheckedCreateWithoutAdminInput[];
    connectOrCreate?: Prisma.SurveyCreateOrConnectWithoutAdminInput | Prisma.SurveyCreateOrConnectWithoutAdminInput[];
    createMany?: Prisma.SurveyCreateManyAdminInputEnvelope;
    connect?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
};
export type SurveyUncheckedCreateNestedManyWithoutAdminInput = {
    create?: Prisma.XOR<Prisma.SurveyCreateWithoutAdminInput, Prisma.SurveyUncheckedCreateWithoutAdminInput> | Prisma.SurveyCreateWithoutAdminInput[] | Prisma.SurveyUncheckedCreateWithoutAdminInput[];
    connectOrCreate?: Prisma.SurveyCreateOrConnectWithoutAdminInput | Prisma.SurveyCreateOrConnectWithoutAdminInput[];
    createMany?: Prisma.SurveyCreateManyAdminInputEnvelope;
    connect?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
};
export type SurveyUpdateManyWithoutAdminNestedInput = {
    create?: Prisma.XOR<Prisma.SurveyCreateWithoutAdminInput, Prisma.SurveyUncheckedCreateWithoutAdminInput> | Prisma.SurveyCreateWithoutAdminInput[] | Prisma.SurveyUncheckedCreateWithoutAdminInput[];
    connectOrCreate?: Prisma.SurveyCreateOrConnectWithoutAdminInput | Prisma.SurveyCreateOrConnectWithoutAdminInput[];
    upsert?: Prisma.SurveyUpsertWithWhereUniqueWithoutAdminInput | Prisma.SurveyUpsertWithWhereUniqueWithoutAdminInput[];
    createMany?: Prisma.SurveyCreateManyAdminInputEnvelope;
    set?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
    disconnect?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
    delete?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
    connect?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
    update?: Prisma.SurveyUpdateWithWhereUniqueWithoutAdminInput | Prisma.SurveyUpdateWithWhereUniqueWithoutAdminInput[];
    updateMany?: Prisma.SurveyUpdateManyWithWhereWithoutAdminInput | Prisma.SurveyUpdateManyWithWhereWithoutAdminInput[];
    deleteMany?: Prisma.SurveyScalarWhereInput | Prisma.SurveyScalarWhereInput[];
};
export type SurveyUncheckedUpdateManyWithoutAdminNestedInput = {
    create?: Prisma.XOR<Prisma.SurveyCreateWithoutAdminInput, Prisma.SurveyUncheckedCreateWithoutAdminInput> | Prisma.SurveyCreateWithoutAdminInput[] | Prisma.SurveyUncheckedCreateWithoutAdminInput[];
    connectOrCreate?: Prisma.SurveyCreateOrConnectWithoutAdminInput | Prisma.SurveyCreateOrConnectWithoutAdminInput[];
    upsert?: Prisma.SurveyUpsertWithWhereUniqueWithoutAdminInput | Prisma.SurveyUpsertWithWhereUniqueWithoutAdminInput[];
    createMany?: Prisma.SurveyCreateManyAdminInputEnvelope;
    set?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
    disconnect?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
    delete?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
    connect?: Prisma.SurveyWhereUniqueInput | Prisma.SurveyWhereUniqueInput[];
    update?: Prisma.SurveyUpdateWithWhereUniqueWithoutAdminInput | Prisma.SurveyUpdateWithWhereUniqueWithoutAdminInput[];
    updateMany?: Prisma.SurveyUpdateManyWithWhereWithoutAdminInput | Prisma.SurveyUpdateManyWithWhereWithoutAdminInput[];
    deleteMany?: Prisma.SurveyScalarWhereInput | Prisma.SurveyScalarWhereInput[];
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type SurveyCreateNestedOneWithoutFieldsInput = {
    create?: Prisma.XOR<Prisma.SurveyCreateWithoutFieldsInput, Prisma.SurveyUncheckedCreateWithoutFieldsInput>;
    connectOrCreate?: Prisma.SurveyCreateOrConnectWithoutFieldsInput;
    connect?: Prisma.SurveyWhereUniqueInput;
};
export type SurveyUpdateOneRequiredWithoutFieldsNestedInput = {
    create?: Prisma.XOR<Prisma.SurveyCreateWithoutFieldsInput, Prisma.SurveyUncheckedCreateWithoutFieldsInput>;
    connectOrCreate?: Prisma.SurveyCreateOrConnectWithoutFieldsInput;
    upsert?: Prisma.SurveyUpsertWithoutFieldsInput;
    connect?: Prisma.SurveyWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SurveyUpdateToOneWithWhereWithoutFieldsInput, Prisma.SurveyUpdateWithoutFieldsInput>, Prisma.SurveyUncheckedUpdateWithoutFieldsInput>;
};
export type SurveyCreateNestedOneWithoutSubmissionsInput = {
    create?: Prisma.XOR<Prisma.SurveyCreateWithoutSubmissionsInput, Prisma.SurveyUncheckedCreateWithoutSubmissionsInput>;
    connectOrCreate?: Prisma.SurveyCreateOrConnectWithoutSubmissionsInput;
    connect?: Prisma.SurveyWhereUniqueInput;
};
export type SurveyUpdateOneRequiredWithoutSubmissionsNestedInput = {
    create?: Prisma.XOR<Prisma.SurveyCreateWithoutSubmissionsInput, Prisma.SurveyUncheckedCreateWithoutSubmissionsInput>;
    connectOrCreate?: Prisma.SurveyCreateOrConnectWithoutSubmissionsInput;
    upsert?: Prisma.SurveyUpsertWithoutSubmissionsInput;
    connect?: Prisma.SurveyWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SurveyUpdateToOneWithWhereWithoutSubmissionsInput, Prisma.SurveyUpdateWithoutSubmissionsInput>, Prisma.SurveyUncheckedUpdateWithoutSubmissionsInput>;
};
export type SurveyCreateWithoutAdminInput = {
    title: string;
    description?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    fields?: Prisma.SurveyFieldCreateNestedManyWithoutSurveyInput;
    submissions?: Prisma.SurveySubmissionCreateNestedManyWithoutSurveyInput;
};
export type SurveyUncheckedCreateWithoutAdminInput = {
    id?: number;
    title: string;
    description?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    fields?: Prisma.SurveyFieldUncheckedCreateNestedManyWithoutSurveyInput;
    submissions?: Prisma.SurveySubmissionUncheckedCreateNestedManyWithoutSurveyInput;
};
export type SurveyCreateOrConnectWithoutAdminInput = {
    where: Prisma.SurveyWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveyCreateWithoutAdminInput, Prisma.SurveyUncheckedCreateWithoutAdminInput>;
};
export type SurveyCreateManyAdminInputEnvelope = {
    data: Prisma.SurveyCreateManyAdminInput | Prisma.SurveyCreateManyAdminInput[];
    skipDuplicates?: boolean;
};
export type SurveyUpsertWithWhereUniqueWithoutAdminInput = {
    where: Prisma.SurveyWhereUniqueInput;
    update: Prisma.XOR<Prisma.SurveyUpdateWithoutAdminInput, Prisma.SurveyUncheckedUpdateWithoutAdminInput>;
    create: Prisma.XOR<Prisma.SurveyCreateWithoutAdminInput, Prisma.SurveyUncheckedCreateWithoutAdminInput>;
};
export type SurveyUpdateWithWhereUniqueWithoutAdminInput = {
    where: Prisma.SurveyWhereUniqueInput;
    data: Prisma.XOR<Prisma.SurveyUpdateWithoutAdminInput, Prisma.SurveyUncheckedUpdateWithoutAdminInput>;
};
export type SurveyUpdateManyWithWhereWithoutAdminInput = {
    where: Prisma.SurveyScalarWhereInput;
    data: Prisma.XOR<Prisma.SurveyUpdateManyMutationInput, Prisma.SurveyUncheckedUpdateManyWithoutAdminInput>;
};
export type SurveyScalarWhereInput = {
    AND?: Prisma.SurveyScalarWhereInput | Prisma.SurveyScalarWhereInput[];
    OR?: Prisma.SurveyScalarWhereInput[];
    NOT?: Prisma.SurveyScalarWhereInput | Prisma.SurveyScalarWhereInput[];
    id?: Prisma.IntFilter<"Survey"> | number;
    title?: Prisma.StringFilter<"Survey"> | string;
    description?: Prisma.StringNullableFilter<"Survey"> | string | null;
    createdBy?: Prisma.IntFilter<"Survey"> | number;
    createdAt?: Prisma.DateTimeFilter<"Survey"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Survey"> | Date | string;
};
export type SurveyCreateWithoutFieldsInput = {
    title: string;
    description?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    admin: Prisma.UserCreateNestedOneWithoutSurveysInput;
    submissions?: Prisma.SurveySubmissionCreateNestedManyWithoutSurveyInput;
};
export type SurveyUncheckedCreateWithoutFieldsInput = {
    id?: number;
    title: string;
    description?: string | null;
    createdBy: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    submissions?: Prisma.SurveySubmissionUncheckedCreateNestedManyWithoutSurveyInput;
};
export type SurveyCreateOrConnectWithoutFieldsInput = {
    where: Prisma.SurveyWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveyCreateWithoutFieldsInput, Prisma.SurveyUncheckedCreateWithoutFieldsInput>;
};
export type SurveyUpsertWithoutFieldsInput = {
    update: Prisma.XOR<Prisma.SurveyUpdateWithoutFieldsInput, Prisma.SurveyUncheckedUpdateWithoutFieldsInput>;
    create: Prisma.XOR<Prisma.SurveyCreateWithoutFieldsInput, Prisma.SurveyUncheckedCreateWithoutFieldsInput>;
    where?: Prisma.SurveyWhereInput;
};
export type SurveyUpdateToOneWithWhereWithoutFieldsInput = {
    where?: Prisma.SurveyWhereInput;
    data: Prisma.XOR<Prisma.SurveyUpdateWithoutFieldsInput, Prisma.SurveyUncheckedUpdateWithoutFieldsInput>;
};
export type SurveyUpdateWithoutFieldsInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    admin?: Prisma.UserUpdateOneRequiredWithoutSurveysNestedInput;
    submissions?: Prisma.SurveySubmissionUpdateManyWithoutSurveyNestedInput;
};
export type SurveyUncheckedUpdateWithoutFieldsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdBy?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    submissions?: Prisma.SurveySubmissionUncheckedUpdateManyWithoutSurveyNestedInput;
};
export type SurveyCreateWithoutSubmissionsInput = {
    title: string;
    description?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    admin: Prisma.UserCreateNestedOneWithoutSurveysInput;
    fields?: Prisma.SurveyFieldCreateNestedManyWithoutSurveyInput;
};
export type SurveyUncheckedCreateWithoutSubmissionsInput = {
    id?: number;
    title: string;
    description?: string | null;
    createdBy: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    fields?: Prisma.SurveyFieldUncheckedCreateNestedManyWithoutSurveyInput;
};
export type SurveyCreateOrConnectWithoutSubmissionsInput = {
    where: Prisma.SurveyWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveyCreateWithoutSubmissionsInput, Prisma.SurveyUncheckedCreateWithoutSubmissionsInput>;
};
export type SurveyUpsertWithoutSubmissionsInput = {
    update: Prisma.XOR<Prisma.SurveyUpdateWithoutSubmissionsInput, Prisma.SurveyUncheckedUpdateWithoutSubmissionsInput>;
    create: Prisma.XOR<Prisma.SurveyCreateWithoutSubmissionsInput, Prisma.SurveyUncheckedCreateWithoutSubmissionsInput>;
    where?: Prisma.SurveyWhereInput;
};
export type SurveyUpdateToOneWithWhereWithoutSubmissionsInput = {
    where?: Prisma.SurveyWhereInput;
    data: Prisma.XOR<Prisma.SurveyUpdateWithoutSubmissionsInput, Prisma.SurveyUncheckedUpdateWithoutSubmissionsInput>;
};
export type SurveyUpdateWithoutSubmissionsInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    admin?: Prisma.UserUpdateOneRequiredWithoutSurveysNestedInput;
    fields?: Prisma.SurveyFieldUpdateManyWithoutSurveyNestedInput;
};
export type SurveyUncheckedUpdateWithoutSubmissionsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdBy?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    fields?: Prisma.SurveyFieldUncheckedUpdateManyWithoutSurveyNestedInput;
};
export type SurveyCreateManyAdminInput = {
    id?: number;
    title: string;
    description?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SurveyUpdateWithoutAdminInput = {
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    fields?: Prisma.SurveyFieldUpdateManyWithoutSurveyNestedInput;
    submissions?: Prisma.SurveySubmissionUpdateManyWithoutSurveyNestedInput;
};
export type SurveyUncheckedUpdateWithoutAdminInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    fields?: Prisma.SurveyFieldUncheckedUpdateManyWithoutSurveyNestedInput;
    submissions?: Prisma.SurveySubmissionUncheckedUpdateManyWithoutSurveyNestedInput;
};
export type SurveyUncheckedUpdateManyWithoutAdminInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveyCountOutputType = {
    fields: number;
    submissions: number;
};
export type SurveyCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    fields?: boolean | SurveyCountOutputTypeCountFieldsArgs;
    submissions?: boolean | SurveyCountOutputTypeCountSubmissionsArgs;
};
export type SurveyCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyCountOutputTypeSelect<ExtArgs> | null;
};
export type SurveyCountOutputTypeCountFieldsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveyFieldWhereInput;
};
export type SurveyCountOutputTypeCountSubmissionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveySubmissionWhereInput;
};
export type SurveySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    admin?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    fields?: boolean | Prisma.Survey$fieldsArgs<ExtArgs>;
    submissions?: boolean | Prisma.Survey$submissionsArgs<ExtArgs>;
    _count?: boolean | Prisma.SurveyCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["survey"]>;
export type SurveySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    admin?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["survey"]>;
export type SurveySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    title?: boolean;
    description?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    admin?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["survey"]>;
export type SurveySelectScalar = {
    id?: boolean;
    title?: boolean;
    description?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SurveyOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "title" | "description" | "createdBy" | "createdAt" | "updatedAt", ExtArgs["result"]["survey"]>;
export type SurveyInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    admin?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    fields?: boolean | Prisma.Survey$fieldsArgs<ExtArgs>;
    submissions?: boolean | Prisma.Survey$submissionsArgs<ExtArgs>;
    _count?: boolean | Prisma.SurveyCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SurveyIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    admin?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type SurveyIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    admin?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $SurveyPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Survey";
    objects: {
        admin: Prisma.$UserPayload<ExtArgs>;
        fields: Prisma.$SurveyFieldPayload<ExtArgs>[];
        submissions: Prisma.$SurveySubmissionPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        title: string;
        description: string | null;
        createdBy: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["survey"]>;
    composites: {};
};
export type SurveyGetPayload<S extends boolean | null | undefined | SurveyDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SurveyPayload, S>;
export type SurveyCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SurveyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SurveyCountAggregateInputType | true;
};
export interface SurveyDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Survey'];
        meta: {
            name: 'Survey';
        };
    };
    findUnique<T extends SurveyFindUniqueArgs>(args: Prisma.SelectSubset<T, SurveyFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SurveyFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SurveyFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SurveyFindFirstArgs>(args?: Prisma.SelectSubset<T, SurveyFindFirstArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SurveyFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SurveyFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SurveyFindManyArgs>(args?: Prisma.SelectSubset<T, SurveyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SurveyCreateArgs>(args: Prisma.SelectSubset<T, SurveyCreateArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SurveyCreateManyArgs>(args?: Prisma.SelectSubset<T, SurveyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SurveyCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SurveyCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SurveyDeleteArgs>(args: Prisma.SelectSubset<T, SurveyDeleteArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SurveyUpdateArgs>(args: Prisma.SelectSubset<T, SurveyUpdateArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SurveyDeleteManyArgs>(args?: Prisma.SelectSubset<T, SurveyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SurveyUpdateManyArgs>(args: Prisma.SelectSubset<T, SurveyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SurveyUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SurveyUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SurveyUpsertArgs>(args: Prisma.SelectSubset<T, SurveyUpsertArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SurveyCountArgs>(args?: Prisma.Subset<T, SurveyCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SurveyCountAggregateOutputType> : number>;
    aggregate<T extends SurveyAggregateArgs>(args: Prisma.Subset<T, SurveyAggregateArgs>): Prisma.PrismaPromise<GetSurveyAggregateType<T>>;
    groupBy<T extends SurveyGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SurveyGroupByArgs['orderBy'];
    } : {
        orderBy?: SurveyGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SurveyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSurveyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SurveyFieldRefs;
}
export interface Prisma__SurveyClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    admin<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    fields<T extends Prisma.Survey$fieldsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Survey$fieldsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    submissions<T extends Prisma.Survey$submissionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Survey$submissionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveySubmissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SurveyFieldRefs {
    readonly id: Prisma.FieldRef<"Survey", 'Int'>;
    readonly title: Prisma.FieldRef<"Survey", 'String'>;
    readonly description: Prisma.FieldRef<"Survey", 'String'>;
    readonly createdBy: Prisma.FieldRef<"Survey", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"Survey", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Survey", 'DateTime'>;
}
export type SurveyFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    where: Prisma.SurveyWhereUniqueInput;
};
export type SurveyFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    where: Prisma.SurveyWhereUniqueInput;
};
export type SurveyFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    where?: Prisma.SurveyWhereInput;
    orderBy?: Prisma.SurveyOrderByWithRelationInput | Prisma.SurveyOrderByWithRelationInput[];
    cursor?: Prisma.SurveyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SurveyScalarFieldEnum | Prisma.SurveyScalarFieldEnum[];
};
export type SurveyFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    where?: Prisma.SurveyWhereInput;
    orderBy?: Prisma.SurveyOrderByWithRelationInput | Prisma.SurveyOrderByWithRelationInput[];
    cursor?: Prisma.SurveyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SurveyScalarFieldEnum | Prisma.SurveyScalarFieldEnum[];
};
export type SurveyFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    where?: Prisma.SurveyWhereInput;
    orderBy?: Prisma.SurveyOrderByWithRelationInput | Prisma.SurveyOrderByWithRelationInput[];
    cursor?: Prisma.SurveyWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SurveyScalarFieldEnum | Prisma.SurveyScalarFieldEnum[];
};
export type SurveyCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveyCreateInput, Prisma.SurveyUncheckedCreateInput>;
};
export type SurveyCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SurveyCreateManyInput | Prisma.SurveyCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SurveyCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    data: Prisma.SurveyCreateManyInput | Prisma.SurveyCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SurveyIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SurveyUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveyUpdateInput, Prisma.SurveyUncheckedUpdateInput>;
    where: Prisma.SurveyWhereUniqueInput;
};
export type SurveyUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SurveyUpdateManyMutationInput, Prisma.SurveyUncheckedUpdateManyInput>;
    where?: Prisma.SurveyWhereInput;
    limit?: number;
};
export type SurveyUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveyUpdateManyMutationInput, Prisma.SurveyUncheckedUpdateManyInput>;
    where?: Prisma.SurveyWhereInput;
    limit?: number;
    include?: Prisma.SurveyIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SurveyUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    where: Prisma.SurveyWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveyCreateInput, Prisma.SurveyUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SurveyUpdateInput, Prisma.SurveyUncheckedUpdateInput>;
};
export type SurveyDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
    where: Prisma.SurveyWhereUniqueInput;
};
export type SurveyDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveyWhereInput;
    limit?: number;
};
export type Survey$fieldsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelect<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    include?: Prisma.SurveyFieldInclude<ExtArgs> | null;
    where?: Prisma.SurveyFieldWhereInput;
    orderBy?: Prisma.SurveyFieldOrderByWithRelationInput | Prisma.SurveyFieldOrderByWithRelationInput[];
    cursor?: Prisma.SurveyFieldWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SurveyFieldScalarFieldEnum | Prisma.SurveyFieldScalarFieldEnum[];
};
export type Survey$submissionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SurveyDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveySelect<ExtArgs> | null;
    omit?: Prisma.SurveyOmit<ExtArgs> | null;
    include?: Prisma.SurveyInclude<ExtArgs> | null;
};
export {};
