"use client";

import { useState } from "react";
import useAuth from "@/src/hooks/useAuth";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import { Grid } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
import Link from "next/link";

import Input from "@/src/components/ui/Input";
import Button from "@/src/components/ui/Button";
import AlertMessage from "@/src/components/ui/AlertMessage";

import { Typography, Box } from "@mui/material";

interface LoginFormValues {
  email: string;
  password: string;
}

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const SignInPage = () => {
  const { session, status } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  });

  const handleSubmit = async (
    values: LoginFormValues,
    { resetForm }: FormikHelpers<LoginFormValues>,
  ) => {
    setLoading(true);
    try {
      const res = await signIn("credentials", {
        redirect: false,
        email: values.email,
        password: values.password,
      });

      if (res?.error) {
        setAlert({
          open: true,
          message: "Incorrect email or password",
          severity: "error",
        });
      } else {
        setAlert({
          open: true,
          message: "Login successful!",
          severity: "success",
        });
        resetForm();

        if (res?.ok) {
          if (session?.user?.role === "ADMIN") router.push("/dashboard/admin");
          else if (session?.user?.role === "OFFICER")
            router.push("/dashboard/officer");
        }
      }
    } catch (err: any) {
      setAlert({
        open: true,
        message: "Incorrect email or password",
        severity: "error",
      });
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
          Login to Account
        </h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, errors, touched }) => (
            <Form className="space-y-4">
              <Box>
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
              <Box>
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
                Login
              </Button>
            </Form>
          )}
        </Formik>

        <p className="text-center mt-4 text-sm">
          Don’t have an account?{" "}
          <Link href="/auth/sign-up" className="text-green-700 font-medium">
            Sign Up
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

export default SignInPage;
