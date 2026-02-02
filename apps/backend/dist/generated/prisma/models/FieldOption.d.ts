import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FieldOptionModel = runtime.Types.Result.DefaultSelection<Prisma.$FieldOptionPayload>;
export type AggregateFieldOption = {
    _count: FieldOptionCountAggregateOutputType | null;
    _avg: FieldOptionAvgAggregateOutputType | null;
    _sum: FieldOptionSumAggregateOutputType | null;
    _min: FieldOptionMinAggregateOutputType | null;
    _max: FieldOptionMaxAggregateOutputType | null;
};
export type FieldOptionAvgAggregateOutputType = {
    id: number | null;
    fieldId: number | null;
};
export type FieldOptionSumAggregateOutputType = {
    id: number | null;
    fieldId: number | null;
};
export type FieldOptionMinAggregateOutputType = {
    id: number | null;
    fieldId: number | null;
    value: string | null;
};
export type FieldOptionMaxAggregateOutputType = {
    id: number | null;
    fieldId: number | null;
    value: string | null;
};
export type FieldOptionCountAggregateOutputType = {
    id: number;
    fieldId: number;
    value: number;
    _all: number;
};
export type FieldOptionAvgAggregateInputType = {
    id?: true;
    fieldId?: true;
};
export type FieldOptionSumAggregateInputType = {
    id?: true;
    fieldId?: true;
};
export type FieldOptionMinAggregateInputType = {
    id?: true;
    fieldId?: true;
    value?: true;
};
export type FieldOptionMaxAggregateInputType = {
    id?: true;
    fieldId?: true;
    value?: true;
};
export type FieldOptionCountAggregateInputType = {
    id?: true;
    fieldId?: true;
    value?: true;
    _all?: true;
};
export type FieldOptionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldOptionWhereInput;
    orderBy?: Prisma.FieldOptionOrderByWithRelationInput | Prisma.FieldOptionOrderByWithRelationInput[];
    cursor?: Prisma.FieldOptionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FieldOptionCountAggregateInputType;
    _avg?: FieldOptionAvgAggregateInputType;
    _sum?: FieldOptionSumAggregateInputType;
    _min?: FieldOptionMinAggregateInputType;
    _max?: FieldOptionMaxAggregateInputType;
};
export type GetFieldOptionAggregateType<T extends FieldOptionAggregateArgs> = {
    [P in keyof T & keyof AggregateFieldOption]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFieldOption[P]> : Prisma.GetScalarType<T[P], AggregateFieldOption[P]>;
};
export type FieldOptionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldOptionWhereInput;
    orderBy?: Prisma.FieldOptionOrderByWithAggregationInput | Prisma.FieldOptionOrderByWithAggregationInput[];
    by: Prisma.FieldOptionScalarFieldEnum[] | Prisma.FieldOptionScalarFieldEnum;
    having?: Prisma.FieldOptionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FieldOptionCountAggregateInputType | true;
    _avg?: FieldOptionAvgAggregateInputType;
    _sum?: FieldOptionSumAggregateInputType;
    _min?: FieldOptionMinAggregateInputType;
    _max?: FieldOptionMaxAggregateInputType;
};
export type FieldOptionGroupByOutputType = {
    id: number;
    fieldId: number;
    value: string;
    _count: FieldOptionCountAggregateOutputType | null;
    _avg: FieldOptionAvgAggregateOutputType | null;
    _sum: FieldOptionSumAggregateOutputType | null;
    _min: FieldOptionMinAggregateOutputType | null;
    _max: FieldOptionMaxAggregateOutputType | null;
};
type GetFieldOptionGroupByPayload<T extends FieldOptionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FieldOptionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FieldOptionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FieldOptionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FieldOptionGroupByOutputType[P]>;
}>>;
export type FieldOptionWhereInput = {
    AND?: Prisma.FieldOptionWhereInput | Prisma.FieldOptionWhereInput[];
    OR?: Prisma.FieldOptionWhereInput[];
    NOT?: Prisma.FieldOptionWhereInput | Prisma.FieldOptionWhereInput[];
    id?: Prisma.IntFilter<"FieldOption"> | number;
    fieldId?: Prisma.IntFilter<"FieldOption"> | number;
    value?: Prisma.StringFilter<"FieldOption"> | string;
    field?: Prisma.XOR<Prisma.SurveyFieldScalarRelationFilter, Prisma.SurveyFieldWhereInput>;
};
export type FieldOptionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
    field?: Prisma.SurveyFieldOrderByWithRelationInput;
};
export type FieldOptionWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    AND?: Prisma.FieldOptionWhereInput | Prisma.FieldOptionWhereInput[];
    OR?: Prisma.FieldOptionWhereInput[];
    NOT?: Prisma.FieldOptionWhereInput | Prisma.FieldOptionWhereInput[];
    fieldId?: Prisma.IntFilter<"FieldOption"> | number;
    value?: Prisma.StringFilter<"FieldOption"> | string;
    field?: Prisma.XOR<Prisma.SurveyFieldScalarRelationFilter, Prisma.SurveyFieldWhereInput>;
}, "id">;
export type FieldOptionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
    _count?: Prisma.FieldOptionCountOrderByAggregateInput;
    _avg?: Prisma.FieldOptionAvgOrderByAggregateInput;
    _max?: Prisma.FieldOptionMaxOrderByAggregateInput;
    _min?: Prisma.FieldOptionMinOrderByAggregateInput;
    _sum?: Prisma.FieldOptionSumOrderByAggregateInput;
};
export type FieldOptionScalarWhereWithAggregatesInput = {
    AND?: Prisma.FieldOptionScalarWhereWithAggregatesInput | Prisma.FieldOptionScalarWhereWithAggregatesInput[];
    OR?: Prisma.FieldOptionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FieldOptionScalarWhereWithAggregatesInput | Prisma.FieldOptionScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"FieldOption"> | number;
    fieldId?: Prisma.IntWithAggregatesFilter<"FieldOption"> | number;
    value?: Prisma.StringWithAggregatesFilter<"FieldOption"> | string;
};
export type FieldOptionCreateInput = {
    value: string;
    field: Prisma.SurveyFieldCreateNestedOneWithoutOptionsInput;
};
export type FieldOptionUncheckedCreateInput = {
    id?: number;
    fieldId: number;
    value: string;
};
export type FieldOptionUpdateInput = {
    value?: Prisma.StringFieldUpdateOperationsInput | string;
    field?: Prisma.SurveyFieldUpdateOneRequiredWithoutOptionsNestedInput;
};
export type FieldOptionUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fieldId?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FieldOptionCreateManyInput = {
    id?: number;
    fieldId: number;
    value: string;
};
export type FieldOptionUpdateManyMutationInput = {
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FieldOptionUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    fieldId?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FieldOptionListRelationFilter = {
    every?: Prisma.FieldOptionWhereInput;
    some?: Prisma.FieldOptionWhereInput;
    none?: Prisma.FieldOptionWhereInput;
};
export type FieldOptionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FieldOptionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type FieldOptionAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
};
export type FieldOptionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type FieldOptionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
    value?: Prisma.SortOrder;
};
export type FieldOptionSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    fieldId?: Prisma.SortOrder;
};
export type FieldOptionCreateNestedManyWithoutFieldInput = {
    create?: Prisma.XOR<Prisma.FieldOptionCreateWithoutFieldInput, Prisma.FieldOptionUncheckedCreateWithoutFieldInput> | Prisma.FieldOptionCreateWithoutFieldInput[] | Prisma.FieldOptionUncheckedCreateWithoutFieldInput[];
    connectOrCreate?: Prisma.FieldOptionCreateOrConnectWithoutFieldInput | Prisma.FieldOptionCreateOrConnectWithoutFieldInput[];
    createMany?: Prisma.FieldOptionCreateManyFieldInputEnvelope;
    connect?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
};
export type FieldOptionUncheckedCreateNestedManyWithoutFieldInput = {
    create?: Prisma.XOR<Prisma.FieldOptionCreateWithoutFieldInput, Prisma.FieldOptionUncheckedCreateWithoutFieldInput> | Prisma.FieldOptionCreateWithoutFieldInput[] | Prisma.FieldOptionUncheckedCreateWithoutFieldInput[];
    connectOrCreate?: Prisma.FieldOptionCreateOrConnectWithoutFieldInput | Prisma.FieldOptionCreateOrConnectWithoutFieldInput[];
    createMany?: Prisma.FieldOptionCreateManyFieldInputEnvelope;
    connect?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
};
export type FieldOptionUpdateManyWithoutFieldNestedInput = {
    create?: Prisma.XOR<Prisma.FieldOptionCreateWithoutFieldInput, Prisma.FieldOptionUncheckedCreateWithoutFieldInput> | Prisma.FieldOptionCreateWithoutFieldInput[] | Prisma.FieldOptionUncheckedCreateWithoutFieldInput[];
    connectOrCreate?: Prisma.FieldOptionCreateOrConnectWithoutFieldInput | Prisma.FieldOptionCreateOrConnectWithoutFieldInput[];
    upsert?: Prisma.FieldOptionUpsertWithWhereUniqueWithoutFieldInput | Prisma.FieldOptionUpsertWithWhereUniqueWithoutFieldInput[];
    createMany?: Prisma.FieldOptionCreateManyFieldInputEnvelope;
    set?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
    disconnect?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
    delete?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
    connect?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
    update?: Prisma.FieldOptionUpdateWithWhereUniqueWithoutFieldInput | Prisma.FieldOptionUpdateWithWhereUniqueWithoutFieldInput[];
    updateMany?: Prisma.FieldOptionUpdateManyWithWhereWithoutFieldInput | Prisma.FieldOptionUpdateManyWithWhereWithoutFieldInput[];
    deleteMany?: Prisma.FieldOptionScalarWhereInput | Prisma.FieldOptionScalarWhereInput[];
};
export type FieldOptionUncheckedUpdateManyWithoutFieldNestedInput = {
    create?: Prisma.XOR<Prisma.FieldOptionCreateWithoutFieldInput, Prisma.FieldOptionUncheckedCreateWithoutFieldInput> | Prisma.FieldOptionCreateWithoutFieldInput[] | Prisma.FieldOptionUncheckedCreateWithoutFieldInput[];
    connectOrCreate?: Prisma.FieldOptionCreateOrConnectWithoutFieldInput | Prisma.FieldOptionCreateOrConnectWithoutFieldInput[];
    upsert?: Prisma.FieldOptionUpsertWithWhereUniqueWithoutFieldInput | Prisma.FieldOptionUpsertWithWhereUniqueWithoutFieldInput[];
    createMany?: Prisma.FieldOptionCreateManyFieldInputEnvelope;
    set?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
    disconnect?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
    delete?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
    connect?: Prisma.FieldOptionWhereUniqueInput | Prisma.FieldOptionWhereUniqueInput[];
    update?: Prisma.FieldOptionUpdateWithWhereUniqueWithoutFieldInput | Prisma.FieldOptionUpdateWithWhereUniqueWithoutFieldInput[];
    updateMany?: Prisma.FieldOptionUpdateManyWithWhereWithoutFieldInput | Prisma.FieldOptionUpdateManyWithWhereWithoutFieldInput[];
    deleteMany?: Prisma.FieldOptionScalarWhereInput | Prisma.FieldOptionScalarWhereInput[];
};
export type FieldOptionCreateWithoutFieldInput = {
    value: string;
};
export type FieldOptionUncheckedCreateWithoutFieldInput = {
    id?: number;
    value: string;
};
export type FieldOptionCreateOrConnectWithoutFieldInput = {
    where: Prisma.FieldOptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.FieldOptionCreateWithoutFieldInput, Prisma.FieldOptionUncheckedCreateWithoutFieldInput>;
};
export type FieldOptionCreateManyFieldInputEnvelope = {
    data: Prisma.FieldOptionCreateManyFieldInput | Prisma.FieldOptionCreateManyFieldInput[];
    skipDuplicates?: boolean;
};
export type FieldOptionUpsertWithWhereUniqueWithoutFieldInput = {
    where: Prisma.FieldOptionWhereUniqueInput;
    update: Prisma.XOR<Prisma.FieldOptionUpdateWithoutFieldInput, Prisma.FieldOptionUncheckedUpdateWithoutFieldInput>;
    create: Prisma.XOR<Prisma.FieldOptionCreateWithoutFieldInput, Prisma.FieldOptionUncheckedCreateWithoutFieldInput>;
};
export type FieldOptionUpdateWithWhereUniqueWithoutFieldInput = {
    where: Prisma.FieldOptionWhereUniqueInput;
    data: Prisma.XOR<Prisma.FieldOptionUpdateWithoutFieldInput, Prisma.FieldOptionUncheckedUpdateWithoutFieldInput>;
};
export type FieldOptionUpdateManyWithWhereWithoutFieldInput = {
    where: Prisma.FieldOptionScalarWhereInput;
    data: Prisma.XOR<Prisma.FieldOptionUpdateManyMutationInput, Prisma.FieldOptionUncheckedUpdateManyWithoutFieldInput>;
};
export type FieldOptionScalarWhereInput = {
    AND?: Prisma.FieldOptionScalarWhereInput | Prisma.FieldOptionScalarWhereInput[];
    OR?: Prisma.FieldOptionScalarWhereInput[];
    NOT?: Prisma.FieldOptionScalarWhereInput | Prisma.FieldOptionScalarWhereInput[];
    id?: Prisma.IntFilter<"FieldOption"> | number;
    fieldId?: Prisma.IntFilter<"FieldOption"> | number;
    value?: Prisma.StringFilter<"FieldOption"> | string;
};
export type FieldOptionCreateManyFieldInput = {
    id?: number;
    value: string;
};
export type FieldOptionUpdateWithoutFieldInput = {
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FieldOptionUncheckedUpdateWithoutFieldInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FieldOptionUncheckedUpdateManyWithoutFieldInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    value?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type FieldOptionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fieldId?: boolean;
    value?: boolean;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fieldOption"]>;
export type FieldOptionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fieldId?: boolean;
    value?: boolean;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fieldOption"]>;
export type FieldOptionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    fieldId?: boolean;
    value?: boolean;
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fieldOption"]>;
export type FieldOptionSelectScalar = {
    id?: boolean;
    fieldId?: boolean;
    value?: boolean;
};
export type FieldOptionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "fieldId" | "value", ExtArgs["result"]["fieldOption"]>;
export type FieldOptionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
};
export type FieldOptionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
};
export type FieldOptionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    field?: boolean | Prisma.SurveyFieldDefaultArgs<ExtArgs>;
};
export type $FieldOptionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FieldOption";
    objects: {
        field: Prisma.$SurveyFieldPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        fieldId: number;
        value: string;
    }, ExtArgs["result"]["fieldOption"]>;
    composites: {};
};
export type FieldOptionGetPayload<S extends boolean | null | undefined | FieldOptionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload, S>;
export type FieldOptionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FieldOptionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FieldOptionCountAggregateInputType | true;
};
export interface FieldOptionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FieldOption'];
        meta: {
            name: 'FieldOption';
        };
    };
    findUnique<T extends FieldOptionFindUniqueArgs>(args: Prisma.SelectSubset<T, FieldOptionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FieldOptionClient<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FieldOptionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FieldOptionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FieldOptionClient<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FieldOptionFindFirstArgs>(args?: Prisma.SelectSubset<T, FieldOptionFindFirstArgs<ExtArgs>>): Prisma.Prisma__FieldOptionClient<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FieldOptionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FieldOptionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FieldOptionClient<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FieldOptionFindManyArgs>(args?: Prisma.SelectSubset<T, FieldOptionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FieldOptionCreateArgs>(args: Prisma.SelectSubset<T, FieldOptionCreateArgs<ExtArgs>>): Prisma.Prisma__FieldOptionClient<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FieldOptionCreateManyArgs>(args?: Prisma.SelectSubset<T, FieldOptionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FieldOptionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FieldOptionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FieldOptionDeleteArgs>(args: Prisma.SelectSubset<T, FieldOptionDeleteArgs<ExtArgs>>): Prisma.Prisma__FieldOptionClient<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FieldOptionUpdateArgs>(args: Prisma.SelectSubset<T, FieldOptionUpdateArgs<ExtArgs>>): Prisma.Prisma__FieldOptionClient<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FieldOptionDeleteManyArgs>(args?: Prisma.SelectSubset<T, FieldOptionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FieldOptionUpdateManyArgs>(args: Prisma.SelectSubset<T, FieldOptionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FieldOptionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FieldOptionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FieldOptionUpsertArgs>(args: Prisma.SelectSubset<T, FieldOptionUpsertArgs<ExtArgs>>): Prisma.Prisma__FieldOptionClient<runtime.Types.Result.GetResult<Prisma.$FieldOptionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FieldOptionCountArgs>(args?: Prisma.Subset<T, FieldOptionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FieldOptionCountAggregateOutputType> : number>;
    aggregate<T extends FieldOptionAggregateArgs>(args: Prisma.Subset<T, FieldOptionAggregateArgs>): Prisma.PrismaPromise<GetFieldOptionAggregateType<T>>;
    groupBy<T extends FieldOptionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FieldOptionGroupByArgs['orderBy'];
    } : {
        orderBy?: FieldOptionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FieldOptionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFieldOptionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FieldOptionFieldRefs;
}
export interface Prisma__FieldOptionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    field<T extends Prisma.SurveyFieldDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SurveyFieldDefaultArgs<ExtArgs>>): Prisma.Prisma__SurveyFieldClient<runtime.Types.Result.GetResult<Prisma.$SurveyFieldPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FieldOptionFieldRefs {
    readonly id: Prisma.FieldRef<"FieldOption", 'Int'>;
    readonly fieldId: Prisma.FieldRef<"FieldOption", 'Int'>;
    readonly value: Prisma.FieldRef<"FieldOption", 'String'>;
}
export type FieldOptionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelect<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    include?: Prisma.FieldOptionInclude<ExtArgs> | null;
    where: Prisma.FieldOptionWhereUniqueInput;
};
export type FieldOptionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelect<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    include?: Prisma.FieldOptionInclude<ExtArgs> | null;
    where: Prisma.FieldOptionWhereUniqueInput;
};
export type FieldOptionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FieldOptionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FieldOptionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type FieldOptionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelect<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    include?: Prisma.FieldOptionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FieldOptionCreateInput, Prisma.FieldOptionUncheckedCreateInput>;
};
export type FieldOptionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FieldOptionCreateManyInput | Prisma.FieldOptionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FieldOptionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    data: Prisma.FieldOptionCreateManyInput | Prisma.FieldOptionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FieldOptionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FieldOptionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelect<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    include?: Prisma.FieldOptionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FieldOptionUpdateInput, Prisma.FieldOptionUncheckedUpdateInput>;
    where: Prisma.FieldOptionWhereUniqueInput;
};
export type FieldOptionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FieldOptionUpdateManyMutationInput, Prisma.FieldOptionUncheckedUpdateManyInput>;
    where?: Prisma.FieldOptionWhereInput;
    limit?: number;
};
export type FieldOptionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FieldOptionUpdateManyMutationInput, Prisma.FieldOptionUncheckedUpdateManyInput>;
    where?: Prisma.FieldOptionWhereInput;
    limit?: number;
    include?: Prisma.FieldOptionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FieldOptionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelect<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    include?: Prisma.FieldOptionInclude<ExtArgs> | null;
    where: Prisma.FieldOptionWhereUniqueInput;
    create: Prisma.XOR<Prisma.FieldOptionCreateInput, Prisma.FieldOptionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FieldOptionUpdateInput, Prisma.FieldOptionUncheckedUpdateInput>;
};
export type FieldOptionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelect<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    include?: Prisma.FieldOptionInclude<ExtArgs> | null;
    where: Prisma.FieldOptionWhereUniqueInput;
};
export type FieldOptionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FieldOptionWhereInput;
    limit?: number;
};
export type FieldOptionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FieldOptionSelect<ExtArgs> | null;
    omit?: Prisma.FieldOptionOmit<ExtArgs> | null;
    include?: Prisma.FieldOptionInclude<ExtArgs> | null;
};
export {};
