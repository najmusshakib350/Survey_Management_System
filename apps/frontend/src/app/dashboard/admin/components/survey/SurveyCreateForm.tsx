"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import Input from "@/src/components/ui/Input";
import Button from "@/src/components/ui/Button";
import AlertMessage from "@/src/components/ui/AlertMessage";

import { createSurvey } from "@/src/services/survey.service";

interface SurveyFormValues {
  title: string;
  description: string;
}

const SurveySchema = Yup.object().shape({
  title: Yup.string().required("Title is required"),
  description: Yup.string(),
});

const SurveyCreateForm = () => {
  const { data: session } = useSession();

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "info" | "warning",
  });

  const handleSubmit = async (
    values: SurveyFormValues,
    { resetForm }: FormikHelpers<SurveyFormValues>,
  ) => {
    if (!session) {
      return;
    }
    setLoading(true);
    try {
      const res = await createSurvey(values, session.user.token);
      setAlert({
        open: true,
        message: `Survey "${res.title}" created successfully!`,
        severity: "success",
      });
      resetForm();
    } catch (err: any) {
      setAlert({
        open: true,
        message: err?.message || "Failed to create survey",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        Create Survey
      </h2>

      <Formik
        initialValues={{ title: "", description: "" }}
        validationSchema={SurveySchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, errors, touched }) => (
          <Form className="space-y-4">
            <div>
              <Input
                label="Title"
                name="title"
                value={values.title}
                onChange={handleChange}
                error={touched.title ? errors.title : ""}
              />
            </div>

            <div>
              <Input
                label="Description"
                name="description"
                value={values.description}
                onChange={handleChange}
                error={touched.description ? errors.description : ""}
              />
            </div>

            <Button type="submit" loading={loading}>
              Create Survey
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

export default SurveyCreateForm;
