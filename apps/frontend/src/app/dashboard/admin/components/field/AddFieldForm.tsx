"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import Input from "@/src/components/ui/Input";
import Button from "@/src/components/ui/Button";
import AlertMessage from "@/src/components/ui/AlertMessage";
import api from "@/src/services/api";
import { SurveyResponse } from "@/src/types/survey.types";
import { Typography, Box } from "@mui/material";

interface FieldFormValues {
  surveyId: string;
  label: string;
  type: string;
  isRequired: boolean;
  options: string[];
  newOption: string;
}

interface AddFieldFormProps {
  serverSurveys: SurveyResponse[];
}

const FieldSchema = Yup.object({
  surveyId: Yup.string().required("Survey is required"),
  label: Yup.string().required("Field label is required"),
  type: Yup.string().required("Field type is required"),
  isRequired: Yup.boolean(),
  options: Yup.array()
    .of(Yup.string())
    .when("type", {
      is: (val: unknown) => val === "RADIO" || val === "SELECT",
      then: (schema) => schema.min(1, "At least one option is required"),
    }),
});

const FIELD_TYPES = [
  { label: "Text", value: "TEXT" },
  { label: "Number", value: "NUMBER" },
  { label: "Textarea", value: "TEXTAREA" },
  { label: "Radio", value: "RADIO" },
  { label: "Select", value: "SELECT" },
];

const AddFieldForm: React.FC<AddFieldFormProps> = ({ serverSurveys }) => {
  const { data: session } = useSession();
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "info" | "warning",
  });

  const handleSubmit = async (
    values: FieldFormValues,
    { resetForm }: FormikHelpers<FieldFormValues>,
  ) => {
    if (!session) return;

    setLoading(true);
    try {
      const body = {
        label: values.label,
        type: values.type,
        isRequired: values.isRequired,
        options: values.options,
      };

      const res = await api.post(
        `/surveys/admin/${values.surveyId}/fields`,
        body,
        {
          headers: {
            Authorization: `Bearer ${session.user.token}`,
            "Content-Type": "application/json",
          },
        },
      );

      setAlert({
        open: true,
        message: `Field "${res.data.label}" created successfully!`,
        severity: "success",
      });
      resetForm();
    } catch (err: any) {
      setAlert({
        open: true,
        message: err?.message || "Failed to create field",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Add Field</h2>

      <Formik<FieldFormValues>
        initialValues={{
          surveyId: serverSurveys[0]?.id.toString() || "",
          label: "",
          type: "TEXT",
          isRequired: true,
          options: [],
          newOption: "",
        }}
        validationSchema={FieldSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, setFieldValue, errors, touched }) => (
          <Form className="space-y-4">
            <Box>
              <Typography sx={{ color: "#625E5E", fontWeight: 500 }}>
                Select Survey
              </Typography>

              <Input
                label=""
                name="surveyId"
                value={values.surveyId}
                onChange={handleChange}
                isSelect
                options={serverSurveys.map((s) => ({
                  label: s.title,
                  value: s.id.toString(),
                }))}
                error={touched.surveyId ? errors.surveyId : ""}
              />
            </Box>

            <Box>
              <Typography sx={{ color: "#625E5E", fontWeight: 500 }}>
                Field Label
              </Typography>
              <Input
                label=""
                name="label"
                value={values.label}
                onChange={handleChange}
                error={touched.label ? errors.label : ""}
              />
            </Box>

            <Box>
              <Typography sx={{ color: "#625E5E", fontWeight: 500 }}>
                Field Type
              </Typography>
              <Input
                label=""
                name="type"
                value={values.type}
                onChange={handleChange}
                isSelect
                options={FIELD_TYPES}
                error={touched.type ? errors.type : ""}
              />
            </Box>

            <Input
              label="Required?"
              name="isRequired"
              value={values.isRequired ? "true" : "false"}
              onChange={(e) =>
                setFieldValue("isRequired", e.target.value === "true")
              }
              isRadio
              options={[
                { label: "Yes", value: "true" },
                { label: "No", value: "false" },
              ]}
            />

            {(values.type === "RADIO" || values.type === "SELECT") && (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    label="Add Option"
                    name="newOption"
                    value={values.newOption}
                    onChange={handleChange}
                  />
                  <Button
                    type="button"
                    onClick={() => {
                      if (values.newOption.trim()) {
                        setFieldValue("options", [
                          ...values.options,
                          values.newOption,
                        ]);
                        setFieldValue("newOption", "");
                      }
                    }}
                  >
                    Add
                  </Button>
                </div>

                <ul className="list-disc pl-5">
                  {values.options.map((opt, idx) => (
                    <li key={idx} className="flex justify-between items-center">
                      {opt}
                      <button
                        type="button"
                        onClick={() =>
                          setFieldValue(
                            "options",
                            values.options.filter((_, i) => i !== idx),
                          )
                        }
                        className="text-red-500 ml-2"
                      >
                        Delete
                      </button>
                    </li>
                  ))}
                </ul>

                {touched.options && errors.options && (
                  <p className="text-red-500 text-sm">{errors.options}</p>
                )}
              </div>
            )}

            <Button type="submit" loading={loading}>
              Add Field
            </Button>
          </Form>
        )}
      </Formik>

      <AlertMessage
        open={alert.open}
        onClose={() => setAlert({ ...alert, open: false })}
        message={alert.message}
        severity={alert.severity}
      />
    </div>
  );
};

export default AddFieldForm;
