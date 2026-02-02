import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SurveyFieldModel = runtime.Types.Result.DefaultSelection<Prisma.$SurveyFieldPayload>;
export type AggregateSurveyField = {
    _count: SurveyFieldCountAggregateOutputType | null;
    _avg: SurveyFieldAvgAggregateOutputType | null;
    _sum: SurveyFieldSumAggregateOutputType | null;
    _min: SurveyFieldMinAggregateOutputType | null;
    _max: SurveyFieldMaxAggregateOutputType | null;
};
export type SurveyFieldAvgAggregateOutputType = {
    id: number | null;
    surveyId: number | null;
};
export type SurveyFieldSumAggregateOutputType = {
    id: number | null;
    surveyId: number | null;
};
export type SurveyFieldMinAggregateOutputType = {
    id: number | null;
    surveyId: number | null;
    label: string | null;
    type: $Enums.FieldType | null;
    isRequired: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SurveyFieldMaxAggregateOutputType = {
    id: number | null;
    surveyId: number | null;
    label: string | null;
    type: $Enums.FieldType | null;
    isRequired: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type SurveyFieldCountAggregateOutputType = {
    id: number;
    surveyId: number;
    label: number;
    type: number;
    isRequired: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type SurveyFieldAvgAggregateInputType = {
    id?: true;
    surveyId?: true;
};
export type SurveyFieldSumAggregateInputType = {
    id?: true;
    surveyId?: true;
};
export type SurveyFieldMinAggregateInputType = {
    id?: true;
    surveyId?: true;
    label?: true;
    type?: true;
    isRequired?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SurveyFieldMaxAggregateInputType = {
    id?: true;
    surveyId?: true;
    label?: true;
    type?: true;
    isRequired?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type SurveyFieldCountAggregateInputType = {
    id?: true;
    surveyId?: true;
    label?: true;
    type?: true;
    isRequired?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type SurveyFieldAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveyFieldWhereInput;
    orderBy?: Prisma.SurveyFieldOrderByWithRelationInput | Prisma.SurveyFieldOrderByWithRelationInput[];
    cursor?: Prisma.SurveyFieldWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SurveyFieldCountAggregateInputType;
    _avg?: SurveyFieldAvgAggregateInputType;
    _sum?: SurveyFieldSumAggregateInputType;
    _min?: SurveyFieldMinAggregateInputType;
    _max?: SurveyFieldMaxAggregateInputType;
};
export type GetSurveyFieldAggregateType<T extends SurveyFieldAggregateArgs> = {
    [P in keyof T & keyof AggregateSurveyField]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSurveyField[P]> : Prisma.GetScalarType<T[P], AggregateSurveyField[P]>;
};
export type SurveyFieldGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveyFieldWhereInput;
    orderBy?: Prisma.SurveyFieldOrderByWithAggregationInput | Prisma.SurveyFieldOrderByWithAggregationInput[];
    by: Prisma.SurveyFieldScalarFieldEnum[] | Prisma.SurveyFieldScalarFieldEnum;
    having?: Prisma.SurveyFieldScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SurveyFieldCountAggregateInputType | true;
    _avg?: SurveyFieldAvgAggregateInputType;
    _sum?: SurveyFieldSumAggregateInputType;
    _min?: SurveyFieldMinAggregateInputType;
    _max?: SurveyFieldMaxAggregateInputType;
};
export type SurveyFieldGroupByOutputType = {
    id: number;
    surveyId: number;
    label: string;
    type: $Enums.FieldType;
    isRequired: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: SurveyFieldCountAggregateOutputType | null;
    _avg: SurveyFieldAvgAggregateOutputType | null;
    _sum: SurveyFieldSumAggregateOutputType | null;
    _min: SurveyFieldMinAggregateOutputType | null;
    _max: SurveyFieldMaxAggregateOutputType | null;
};
type GetSurveyFieldGroupByPayload<T extends SurveyFieldGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SurveyFieldGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SurveyFieldGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SurveyFieldGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SurveyFieldGroupByOutputType[P]>;
}>>;
export type SurveyFieldWhereInput = {
    AND?: Prisma.SurveyFieldWhereInput | Prisma.SurveyFieldWhereInput[];
    OR?: Prisma.SurveyFieldWhereInput[];
    NOT?: Prisma.SurveyFieldWhereInput | Prisma.SurveyFieldWhereInput[];
    id?: Prisma.IntFilter<"SurveyField"> | number;
    surveyId?: Prisma.IntFilter<"SurveyField"> | number;
    label?: Prisma.StringFilter<"SurveyField"> | string;
    type?: Prisma.EnumFieldTypeFilter<"SurveyField"> | $Enums.FieldType;
    isRequired?: Prisma.BoolFilter<"SurveyField"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"SurveyField"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SurveyField"> | Date | string;
    survey?: Prisma.XOR<Prisma.SurveyScalarRelationFilter, Prisma.SurveyWhereInput>;
    options?: Prisma.FieldOptionListRelationFilter;
    answers?: Prisma.SubmissionAnswerListRelationFilter;
};
export type SurveyFieldOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    survey?: Prisma.SurveyOrderByWithRelationInput;
    options?: Prisma.FieldOptionOrderByRelationAggregateInput;
    answers?: Prisma.SubmissionAnswerOrderByRelationAggregateInput;
};
export type SurveyFieldWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.SurveyFieldWhereInput | Prisma.SurveyFieldWhereInput[];
    OR?: Prisma.SurveyFieldWhereInput[];
    NOT?: Prisma.SurveyFieldWhereInput | Prisma.SurveyFieldWhereInput[];
    surveyId?: Prisma.IntFilter<"SurveyField"> | number;
    label?: Prisma.StringFilter<"SurveyField"> | string;
    type?: Prisma.EnumFieldTypeFilter<"SurveyField"> | $Enums.FieldType;
    isRequired?: Prisma.BoolFilter<"SurveyField"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"SurveyField"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SurveyField"> | Date | string;
    survey?: Prisma.XOR<Prisma.SurveyScalarRelationFilter, Prisma.SurveyWhereInput>;
    options?: Prisma.FieldOptionListRelationFilter;
    answers?: Prisma.SubmissionAnswerListRelationFilter;
}, "id">;
export type SurveyFieldOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.SurveyFieldCountOrderByAggregateInput;
    _avg?: Prisma.SurveyFieldAvgOrderByAggregateInput;
    _max?: Prisma.SurveyFieldMaxOrderByAggregateInput;
    _min?: Prisma.SurveyFieldMinOrderByAggregateInput;
    _sum?: Prisma.SurveyFieldSumOrderByAggregateInput;
};
export type SurveyFieldScalarWhereWithAggregatesInput = {
    AND?: Prisma.SurveyFieldScalarWhereWithAggregatesInput | Prisma.SurveyFieldScalarWhereWithAggregatesInput[];
    OR?: Prisma.SurveyFieldScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SurveyFieldScalarWhereWithAggregatesInput | Prisma.SurveyFieldScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"SurveyField"> | number;
    surveyId?: Prisma.IntWithAggregatesFilter<"SurveyField"> | number;
    label?: Prisma.StringWithAggregatesFilter<"SurveyField"> | string;
    type?: Prisma.EnumFieldTypeWithAggregatesFilter<"SurveyField"> | $Enums.FieldType;
    isRequired?: Prisma.BoolWithAggregatesFilter<"SurveyField"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"SurveyField"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"SurveyField"> | Date | string;
};
export type SurveyFieldCreateInput = {
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    survey: Prisma.SurveyCreateNestedOneWithoutFieldsInput;
    options?: Prisma.FieldOptionCreateNestedManyWithoutFieldInput;
    answers?: Prisma.SubmissionAnswerCreateNestedManyWithoutFieldInput;
};
export type SurveyFieldUncheckedCreateInput = {
    id?: number;
    surveyId: number;
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    options?: Prisma.FieldOptionUncheckedCreateNestedManyWithoutFieldInput;
    answers?: Prisma.SubmissionAnswerUncheckedCreateNestedManyWithoutFieldInput;
};
export type SurveyFieldUpdateInput = {
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    survey?: Prisma.SurveyUpdateOneRequiredWithoutFieldsNestedInput;
    options?: Prisma.FieldOptionUpdateManyWithoutFieldNestedInput;
    answers?: Prisma.SubmissionAnswerUpdateManyWithoutFieldNestedInput;
};
export type SurveyFieldUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    options?: Prisma.FieldOptionUncheckedUpdateManyWithoutFieldNestedInput;
    answers?: Prisma.SubmissionAnswerUncheckedUpdateManyWithoutFieldNestedInput;
};
export type SurveyFieldCreateManyInput = {
    id?: number;
    surveyId: number;
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SurveyFieldUpdateManyMutationInput = {
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveyFieldUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveyFieldListRelationFilter = {
    every?: Prisma.SurveyFieldWhereInput;
    some?: Prisma.SurveyFieldWhereInput;
    none?: Prisma.SurveyFieldWhereInput;
};
export type SurveyFieldOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type SurveyFieldCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SurveyFieldAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
};
export type SurveyFieldMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SurveyFieldMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
    label?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type SurveyFieldSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    surveyId?: Prisma.SortOrder;
};
export type SurveyFieldScalarRelationFilter = {
    is?: Prisma.SurveyFieldWhereInput;
    isNot?: Prisma.SurveyFieldWhereInput;
};
export type SurveyFieldCreateNestedManyWithoutSurveyInput = {
    create?: Prisma.XOR<Prisma.SurveyFieldCreateWithoutSurveyInput, Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput> | Prisma.SurveyFieldCreateWithoutSurveyInput[] | Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput[];
    connectOrCreate?: Prisma.SurveyFieldCreateOrConnectWithoutSurveyInput | Prisma.SurveyFieldCreateOrConnectWithoutSurveyInput[];
    createMany?: Prisma.SurveyFieldCreateManySurveyInputEnvelope;
    connect?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
};
export type SurveyFieldUncheckedCreateNestedManyWithoutSurveyInput = {
    create?: Prisma.XOR<Prisma.SurveyFieldCreateWithoutSurveyInput, Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput> | Prisma.SurveyFieldCreateWithoutSurveyInput[] | Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput[];
    connectOrCreate?: Prisma.SurveyFieldCreateOrConnectWithoutSurveyInput | Prisma.SurveyFieldCreateOrConnectWithoutSurveyInput[];
    createMany?: Prisma.SurveyFieldCreateManySurveyInputEnvelope;
    connect?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
};
export type SurveyFieldUpdateManyWithoutSurveyNestedInput = {
    create?: Prisma.XOR<Prisma.SurveyFieldCreateWithoutSurveyInput, Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput> | Prisma.SurveyFieldCreateWithoutSurveyInput[] | Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput[];
    connectOrCreate?: Prisma.SurveyFieldCreateOrConnectWithoutSurveyInput | Prisma.SurveyFieldCreateOrConnectWithoutSurveyInput[];
    upsert?: Prisma.SurveyFieldUpsertWithWhereUniqueWithoutSurveyInput | Prisma.SurveyFieldUpsertWithWhereUniqueWithoutSurveyInput[];
    createMany?: Prisma.SurveyFieldCreateManySurveyInputEnvelope;
    set?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
    disconnect?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
    delete?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
    connect?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
    update?: Prisma.SurveyFieldUpdateWithWhereUniqueWithoutSurveyInput | Prisma.SurveyFieldUpdateWithWhereUniqueWithoutSurveyInput[];
    updateMany?: Prisma.SurveyFieldUpdateManyWithWhereWithoutSurveyInput | Prisma.SurveyFieldUpdateManyWithWhereWithoutSurveyInput[];
    deleteMany?: Prisma.SurveyFieldScalarWhereInput | Prisma.SurveyFieldScalarWhereInput[];
};
export type SurveyFieldUncheckedUpdateManyWithoutSurveyNestedInput = {
    create?: Prisma.XOR<Prisma.SurveyFieldCreateWithoutSurveyInput, Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput> | Prisma.SurveyFieldCreateWithoutSurveyInput[] | Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput[];
    connectOrCreate?: Prisma.SurveyFieldCreateOrConnectWithoutSurveyInput | Prisma.SurveyFieldCreateOrConnectWithoutSurveyInput[];
    upsert?: Prisma.SurveyFieldUpsertWithWhereUniqueWithoutSurveyInput | Prisma.SurveyFieldUpsertWithWhereUniqueWithoutSurveyInput[];
    createMany?: Prisma.SurveyFieldCreateManySurveyInputEnvelope;
    set?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
    disconnect?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
    delete?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
    connect?: Prisma.SurveyFieldWhereUniqueInput | Prisma.SurveyFieldWhereUniqueInput[];
    update?: Prisma.SurveyFieldUpdateWithWhereUniqueWithoutSurveyInput | Prisma.SurveyFieldUpdateWithWhereUniqueWithoutSurveyInput[];
    updateMany?: Prisma.SurveyFieldUpdateManyWithWhereWithoutSurveyInput | Prisma.SurveyFieldUpdateManyWithWhereWithoutSurveyInput[];
    deleteMany?: Prisma.SurveyFieldScalarWhereInput | Prisma.SurveyFieldScalarWhereInput[];
};
export type EnumFieldTypeFieldUpdateOperationsInput = {
    set?: $Enums.FieldType;
};
export type BoolFieldUpdateOperationsInput = {
    set?: boolean;
};
export type SurveyFieldCreateNestedOneWithoutOptionsInput = {
    create?: Prisma.XOR<Prisma.SurveyFieldCreateWithoutOptionsInput, Prisma.SurveyFieldUncheckedCreateWithoutOptionsInput>;
    connectOrCreate?: Prisma.SurveyFieldCreateOrConnectWithoutOptionsInput;
    connect?: Prisma.SurveyFieldWhereUniqueInput;
};
export type SurveyFieldUpdateOneRequiredWithoutOptionsNestedInput = {
    create?: Prisma.XOR<Prisma.SurveyFieldCreateWithoutOptionsInput, Prisma.SurveyFieldUncheckedCreateWithoutOptionsInput>;
    connectOrCreate?: Prisma.SurveyFieldCreateOrConnectWithoutOptionsInput;
    upsert?: Prisma.SurveyFieldUpsertWithoutOptionsInput;
    connect?: Prisma.SurveyFieldWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SurveyFieldUpdateToOneWithWhereWithoutOptionsInput, Prisma.SurveyFieldUpdateWithoutOptionsInput>, Prisma.SurveyFieldUncheckedUpdateWithoutOptionsInput>;
};
export type SurveyFieldCreateNestedOneWithoutAnswersInput = {
    create?: Prisma.XOR<Prisma.SurveyFieldCreateWithoutAnswersInput, Prisma.SurveyFieldUncheckedCreateWithoutAnswersInput>;
    connectOrCreate?: Prisma.SurveyFieldCreateOrConnectWithoutAnswersInput;
    connect?: Prisma.SurveyFieldWhereUniqueInput;
};
export type SurveyFieldUpdateOneRequiredWithoutAnswersNestedInput = {
    create?: Prisma.XOR<Prisma.SurveyFieldCreateWithoutAnswersInput, Prisma.SurveyFieldUncheckedCreateWithoutAnswersInput>;
    connectOrCreate?: Prisma.SurveyFieldCreateOrConnectWithoutAnswersInput;
    upsert?: Prisma.SurveyFieldUpsertWithoutAnswersInput;
    connect?: Prisma.SurveyFieldWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.SurveyFieldUpdateToOneWithWhereWithoutAnswersInput, Prisma.SurveyFieldUpdateWithoutAnswersInput>, Prisma.SurveyFieldUncheckedUpdateWithoutAnswersInput>;
};
export type SurveyFieldCreateWithoutSurveyInput = {
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    options?: Prisma.FieldOptionCreateNestedManyWithoutFieldInput;
    answers?: Prisma.SubmissionAnswerCreateNestedManyWithoutFieldInput;
};
export type SurveyFieldUncheckedCreateWithoutSurveyInput = {
    id?: number;
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    options?: Prisma.FieldOptionUncheckedCreateNestedManyWithoutFieldInput;
    answers?: Prisma.SubmissionAnswerUncheckedCreateNestedManyWithoutFieldInput;
};
export type SurveyFieldCreateOrConnectWithoutSurveyInput = {
    where: Prisma.SurveyFieldWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveyFieldCreateWithoutSurveyInput, Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput>;
};
export type SurveyFieldCreateManySurveyInputEnvelope = {
    data: Prisma.SurveyFieldCreateManySurveyInput | Prisma.SurveyFieldCreateManySurveyInput[];
    skipDuplicates?: boolean;
};
export type SurveyFieldUpsertWithWhereUniqueWithoutSurveyInput = {
    where: Prisma.SurveyFieldWhereUniqueInput;
    update: Prisma.XOR<Prisma.SurveyFieldUpdateWithoutSurveyInput, Prisma.SurveyFieldUncheckedUpdateWithoutSurveyInput>;
    create: Prisma.XOR<Prisma.SurveyFieldCreateWithoutSurveyInput, Prisma.SurveyFieldUncheckedCreateWithoutSurveyInput>;
};
export type SurveyFieldUpdateWithWhereUniqueWithoutSurveyInput = {
    where: Prisma.SurveyFieldWhereUniqueInput;
    data: Prisma.XOR<Prisma.SurveyFieldUpdateWithoutSurveyInput, Prisma.SurveyFieldUncheckedUpdateWithoutSurveyInput>;
};
export type SurveyFieldUpdateManyWithWhereWithoutSurveyInput = {
    where: Prisma.SurveyFieldScalarWhereInput;
    data: Prisma.XOR<Prisma.SurveyFieldUpdateManyMutationInput, Prisma.SurveyFieldUncheckedUpdateManyWithoutSurveyInput>;
};
export type SurveyFieldScalarWhereInput = {
    AND?: Prisma.SurveyFieldScalarWhereInput | Prisma.SurveyFieldScalarWhereInput[];
    OR?: Prisma.SurveyFieldScalarWhereInput[];
    NOT?: Prisma.SurveyFieldScalarWhereInput | Prisma.SurveyFieldScalarWhereInput[];
    id?: Prisma.IntFilter<"SurveyField"> | number;
    surveyId?: Prisma.IntFilter<"SurveyField"> | number;
    label?: Prisma.StringFilter<"SurveyField"> | string;
    type?: Prisma.EnumFieldTypeFilter<"SurveyField"> | $Enums.FieldType;
    isRequired?: Prisma.BoolFilter<"SurveyField"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"SurveyField"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"SurveyField"> | Date | string;
};
export type SurveyFieldCreateWithoutOptionsInput = {
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    survey: Prisma.SurveyCreateNestedOneWithoutFieldsInput;
    answers?: Prisma.SubmissionAnswerCreateNestedManyWithoutFieldInput;
};
export type SurveyFieldUncheckedCreateWithoutOptionsInput = {
    id?: number;
    surveyId: number;
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    answers?: Prisma.SubmissionAnswerUncheckedCreateNestedManyWithoutFieldInput;
};
export type SurveyFieldCreateOrConnectWithoutOptionsInput = {
    where: Prisma.SurveyFieldWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveyFieldCreateWithoutOptionsInput, Prisma.SurveyFieldUncheckedCreateWithoutOptionsInput>;
};
export type SurveyFieldUpsertWithoutOptionsInput = {
    update: Prisma.XOR<Prisma.SurveyFieldUpdateWithoutOptionsInput, Prisma.SurveyFieldUncheckedUpdateWithoutOptionsInput>;
    create: Prisma.XOR<Prisma.SurveyFieldCreateWithoutOptionsInput, Prisma.SurveyFieldUncheckedCreateWithoutOptionsInput>;
    where?: Prisma.SurveyFieldWhereInput;
};
export type SurveyFieldUpdateToOneWithWhereWithoutOptionsInput = {
    where?: Prisma.SurveyFieldWhereInput;
    data: Prisma.XOR<Prisma.SurveyFieldUpdateWithoutOptionsInput, Prisma.SurveyFieldUncheckedUpdateWithoutOptionsInput>;
};
export type SurveyFieldUpdateWithoutOptionsInput = {
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    survey?: Prisma.SurveyUpdateOneRequiredWithoutFieldsNestedInput;
    answers?: Prisma.SubmissionAnswerUpdateManyWithoutFieldNestedInput;
};
export type SurveyFieldUncheckedUpdateWithoutOptionsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    answers?: Prisma.SubmissionAnswerUncheckedUpdateManyWithoutFieldNestedInput;
};
export type SurveyFieldCreateWithoutAnswersInput = {
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    survey: Prisma.SurveyCreateNestedOneWithoutFieldsInput;
    options?: Prisma.FieldOptionCreateNestedManyWithoutFieldInput;
};
export type SurveyFieldUncheckedCreateWithoutAnswersInput = {
    id?: number;
    surveyId: number;
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    options?: Prisma.FieldOptionUncheckedCreateNestedManyWithoutFieldInput;
};
export type SurveyFieldCreateOrConnectWithoutAnswersInput = {
    where: Prisma.SurveyFieldWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveyFieldCreateWithoutAnswersInput, Prisma.SurveyFieldUncheckedCreateWithoutAnswersInput>;
};
export type SurveyFieldUpsertWithoutAnswersInput = {
    update: Prisma.XOR<Prisma.SurveyFieldUpdateWithoutAnswersInput, Prisma.SurveyFieldUncheckedUpdateWithoutAnswersInput>;
    create: Prisma.XOR<Prisma.SurveyFieldCreateWithoutAnswersInput, Prisma.SurveyFieldUncheckedCreateWithoutAnswersInput>;
    where?: Prisma.SurveyFieldWhereInput;
};
export type SurveyFieldUpdateToOneWithWhereWithoutAnswersInput = {
    where?: Prisma.SurveyFieldWhereInput;
    data: Prisma.XOR<Prisma.SurveyFieldUpdateWithoutAnswersInput, Prisma.SurveyFieldUncheckedUpdateWithoutAnswersInput>;
};
export type SurveyFieldUpdateWithoutAnswersInput = {
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    survey?: Prisma.SurveyUpdateOneRequiredWithoutFieldsNestedInput;
    options?: Prisma.FieldOptionUpdateManyWithoutFieldNestedInput;
};
export type SurveyFieldUncheckedUpdateWithoutAnswersInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    surveyId?: Prisma.IntFieldUpdateOperationsInput | number;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    options?: Prisma.FieldOptionUncheckedUpdateManyWithoutFieldNestedInput;
};
export type SurveyFieldCreateManySurveyInput = {
    id?: number;
    label: string;
    type: $Enums.FieldType;
    isRequired?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type SurveyFieldUpdateWithoutSurveyInput = {
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    options?: Prisma.FieldOptionUpdateManyWithoutFieldNestedInput;
    answers?: Prisma.SubmissionAnswerUpdateManyWithoutFieldNestedInput;
};
export type SurveyFieldUncheckedUpdateWithoutSurveyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    options?: Prisma.FieldOptionUncheckedUpdateManyWithoutFieldNestedInput;
    answers?: Prisma.SubmissionAnswerUncheckedUpdateManyWithoutFieldNestedInput;
};
export type SurveyFieldUncheckedUpdateManyWithoutSurveyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    label?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumFieldTypeFieldUpdateOperationsInput | $Enums.FieldType;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type SurveyFieldCountOutputType = {
    options: number;
    answers: number;
};
export type SurveyFieldCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    options?: boolean | SurveyFieldCountOutputTypeCountOptionsArgs;
    answers?: boolean | SurveyFieldCountOutputTypeCountAnswersArgs;
};
export type SurveyFieldCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldCountOutputTypeSelect<ExtArgs> | null;
};
export type SurveyFieldCountOutputTypeCountOptionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldOptionWhereInput;
};
export type SurveyFieldCountOutputTypeCountAnswersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SubmissionAnswerWhereInput;
};
export type SurveyFieldSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    surveyId?: boolean;
    label?: boolean;
    type?: boolean;
    isRequired?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
    options?: boolean | Prisma.SurveyField$optionsArgs<ExtArgs>;
    answers?: boolean | Prisma.SurveyField$answersArgs<ExtArgs>;
    _count?: boolean | Prisma.SurveyFieldCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["surveyField"]>;
export type SurveyFieldSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    surveyId?: boolean;
    label?: boolean;
    type?: boolean;
    isRequired?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["surveyField"]>;
export type SurveyFieldSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    surveyId?: boolean;
    label?: boolean;
    type?: boolean;
    isRequired?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["surveyField"]>;
export type SurveyFieldSelectScalar = {
    id?: boolean;
    surveyId?: boolean;
    label?: boolean;
    type?: boolean;
    isRequired?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type SurveyFieldOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "surveyId" | "label" | "type" | "isRequired" | "createdAt" | "updatedAt", ExtArgs["result"]["surveyField"]>;
export type SurveyFieldInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
    options?: boolean | Prisma.SurveyField$optionsArgs<ExtArgs>;
    answers?: boolean | Prisma.SurveyField$answersArgs<ExtArgs>;
    _count?: boolean | Prisma.SurveyFieldCountOutputTypeDefaultArgs<ExtArgs>;
};
export type SurveyFieldIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
};
export type SurveyFieldIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    survey?: boolean | Prisma.SurveyDefaultArgs<ExtArgs>;
};
export type $SurveyFieldPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SurveyField";
    objects: {
        survey: Prisma.$SurveyPayload<ExtArgs>;
        options: Prisma.$FieldOptionPayload<ExtArgs>[];
        answers: Prisma.$SubmissionAnswerPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        surveyId: number;
        label: string;
        type: $Enums.FieldType;
        isRequired: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["surveyField"]>;
    composites: {};
};
export type SurveyFieldGetPayload<S extends boolean | null | undefined | SurveyFieldDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload, S>;
export type SurveyFieldCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SurveyFieldFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SurveyFieldCountAggregateInputType | true;
};
export interface SurveyFieldDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SurveyField'];
        meta: {
            name: 'SurveyField';
        };
    };
    findUnique<T extends SurveyFieldFindUniqueArgs>(args: Prisma.SelectSubset<T, SurveyFieldFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SurveyFieldFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SurveyFieldFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SurveyFieldFindFirstArgs>(args?: Prisma.SelectSubset<T, SurveyFieldFindFirstArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SurveyFieldFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SurveyFieldFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SurveyFieldFindManyArgs>(args?: Prisma.SelectSubset<T, SurveyFieldFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SurveyFieldCreateArgs>(args: Prisma.SelectSubset<T, SurveyFieldCreateArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SurveyFieldCreateManyArgs>(args?: Prisma.SelectSubset<T, SurveyFieldCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SurveyFieldCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SurveyFieldCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SurveyFieldDeleteArgs>(args: Prisma.SelectSubset<T, SurveyFieldDeleteArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SurveyFieldUpdateArgs>(args: Prisma.SelectSubset<T, SurveyFieldUpdateArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SurveyFieldDeleteManyArgs>(args?: Prisma.SelectSubset<T, SurveyFieldDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SurveyFieldUpdateManyArgs>(args: Prisma.SelectSubset<T, SurveyFieldUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SurveyFieldUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SurveyFieldUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SurveyFieldUpsertArgs>(args: Prisma.SelectSubset<T, SurveyFieldUpsertArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SurveyFieldCountArgs>(args?: Prisma.Subset<T, SurveyFieldCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SurveyFieldCountAggregateOutputType> : number>;
    aggregate<T extends SurveyFieldAggregateArgs>(args: Prisma.Subset<T, SurveyFieldAggregateArgs>): Prisma.PrismaPromise<GetSurveyFieldAggregateType<T>>;
    groupBy<T extends SurveyFieldGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SurveyFieldGroupByArgs['orderBy'];
    } : {
        orderBy?: SurveyFieldGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SurveyFieldGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSurveyFieldGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SurveyFieldFieldRefs;
}
export interface Prisma__SurveyFieldClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    survey<T extends Prisma.SurveyDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SurveyDefaultArgs<ExtArgs>>): Prisma.Prisma__SurveyClient<runtime.Types.Result.GetResult<Prisma.$SurveyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    options<T extends Prisma.SurveyField$optionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SurveyField$optionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    answers<T extends Prisma.SurveyField$answersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SurveyField$answersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SubmissionAnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SurveyFieldFieldRefs {
    readonly id: Prisma.FieldRef<"SurveyField", 'Int'>;
    readonly surveyId: Prisma.FieldRef<"SurveyField", 'Int'>;
    readonly label: Prisma.FieldRef<"SurveyField", 'String'>;
    readonly type: Prisma.FieldRef<"SurveyField", 'FieldType'>;
    readonly isRequired: Prisma.FieldRef<"SurveyField", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"SurveyField", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"SurveyField", 'DateTime'>;
}
export type SurveyFieldFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelect<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    include?: Prisma.SurveyFieldInclude<ExtArgs> | null;
    where: Prisma.SurveyFieldWhereUniqueInput;
};
export type SurveyFieldFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelect<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    include?: Prisma.SurveyFieldInclude<ExtArgs> | null;
    where: Prisma.SurveyFieldWhereUniqueInput;
};
export type SurveyFieldFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SurveyFieldFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SurveyFieldFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SurveyFieldCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelect<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    include?: Prisma.SurveyFieldInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveyFieldCreateInput, Prisma.SurveyFieldUncheckedCreateInput>;
};
export type SurveyFieldCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SurveyFieldCreateManyInput | Prisma.SurveyFieldCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SurveyFieldCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    data: Prisma.SurveyFieldCreateManyInput | Prisma.SurveyFieldCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.SurveyFieldIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type SurveyFieldUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelect<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    include?: Prisma.SurveyFieldInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveyFieldUpdateInput, Prisma.SurveyFieldUncheckedUpdateInput>;
    where: Prisma.SurveyFieldWhereUniqueInput;
};
export type SurveyFieldUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SurveyFieldUpdateManyMutationInput, Prisma.SurveyFieldUncheckedUpdateManyInput>;
    where?: Prisma.SurveyFieldWhereInput;
    limit?: number;
};
export type SurveyFieldUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SurveyFieldUpdateManyMutationInput, Prisma.SurveyFieldUncheckedUpdateManyInput>;
    where?: Prisma.SurveyFieldWhereInput;
    limit?: number;
    include?: Prisma.SurveyFieldIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type SurveyFieldUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelect<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    include?: Prisma.SurveyFieldInclude<ExtArgs> | null;
    where: Prisma.SurveyFieldWhereUniqueInput;
    create: Prisma.XOR<Prisma.SurveyFieldCreateInput, Prisma.SurveyFieldUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SurveyFieldUpdateInput, Prisma.SurveyFieldUncheckedUpdateInput>;
};
export type SurveyFieldDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelect<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    include?: Prisma.SurveyFieldInclude<ExtArgs> | null;
    where: Prisma.SurveyFieldWhereUniqueInput;
};
export type SurveyFieldDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SurveyFieldWhereInput;
    limit?: number;
};
export type SurveyField$optionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelect<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    include?: Prisma.FieldOptionInclude<ExtArgs> | null;
    where?: Prisma.FieldOptionWhereInput;
    orderBy?: Prisma.FieldOptionOrderByWithRelationInput | Prisma.FieldOptionOrderByWithRelationInput[];
    cursor?: Prisma.FieldOptionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FieldOptionScalarFieldEnum | Prisma.FieldOptionScalarFieldEnum[];
};
export type SurveyField$answersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type SurveyFieldDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SurveyFieldSelect<ExtArgs> | null;
    omit?: Prisma.SurveyFieldOmit<ExtArgs> | null;
    include?: Prisma.SurveyFieldInclude<ExtArgs> | null;
};
export {};
