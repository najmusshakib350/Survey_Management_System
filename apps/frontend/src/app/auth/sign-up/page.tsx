"use client";

import { useState } from "react";
import useAuth from "@/src/hooks/useAuth";
import { useRouter } from "next/navigation";
import { Grid } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import Link from "next/link";

import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import Input from "@/src/components/ui/Input";
import Button from "@/src/components/ui/Button";
import AlertMessage from "@/src/components/ui/AlertMessage";
import { signUp } from "@/src/services/auth.service";
import { SignUpRequest } from "@/src/types/auth.types";
import { Typography, Box } from "@mui/material";

const SignUpSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const SignUpForm = () => {
  const { session, status } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  });

  const handleSubmit = async (
    values: SignUpRequest,
    { resetForm }: FormikHelpers<SignUpRequest>,
  ) => {
    setLoading(true);
    try {
      await signUp(values);
      setAlert({
        open: true,
        message: "Signup successful!",
        severity: "success",
      });
      resetForm();
    } catch (err: any) {
      setAlert({ open: true, message: err.message, severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  if (status === "loading" || session) {
    return (
      <Grid
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <CircularProgress sx={{ color: "#27963C" }} size={80} />
      </Grid>
    );
  }
  return (
    <div className="min-h-screen flex justify-center items-center bg-green-100 px-2">
      <div className="w-full max-w-md bg-white rounded-2xl py-6 px-6 sm:px-10 shadow-lg">
        <h2 className="text-center text-green-800 font-semibold text-2xl mb-4">
          Create Account
        </h2>

        <Formik
          initialValues={{ name: "", email: "", password: "" }}
          validationSchema={SignUpSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, errors, touched }) => (
            <Form className="space-y-4">
              <Box mb={1}>
                <Typography sx={{ color: "#625E5E", fontWeight: 500 }}>
                  Full Name
                </Typography>
                <Input
                  label=""
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  error={touched.name ? errors.name : ""}
                />
              </Box>
              <Box mb={1}>
                <Typography sx={{ color: "#625E5E", fontWeight: 500 }}>
                  Email
                </Typography>

                <Input
                  label=""
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  error={touched.email ? errors.email : ""}
                />
              </Box>
              <Box mb={1}>
                <Typography sx={{ color: "#625E5E", fontWeight: 500 }}>
                  Password
                </Typography>

                <Input
                  label=""
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                  error={touched.password ? errors.password : ""}
                  isPassword
                />
              </Box>

              <Button type="submit" loading={loading}>
                Sign Up
              </Button>
            </Form>
          )}
        </Formik>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link href="/auth/sign-in" className="text-green-700 font-medium">
            Login
          </Link>
        </p>
      </div>

      <AlertMessage
        open={alert.open}
        onClose={() => setAlert({ ...alert, open: false })}
        message={alert.message}
        severity={alert.severity}
      />
    </div>
  );
};

export default SignUpForm;
