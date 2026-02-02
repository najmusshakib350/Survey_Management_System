export declare const Role: {
    readonly ADMIN: "ADMIN";
    readonly OFFICER: "OFFICER";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const FieldType: {
    readonly TEXT: "TEXT";
    readonly CHECKBOX: "CHECKBOX";
    readonly RADIO: "RADIO";
    readonly SELECT: "SELECT";
};
export type FieldType = (typeof FieldType)[keyof typeof FieldType];
