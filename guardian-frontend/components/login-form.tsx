'use client';

import { useState } from 'react';
import { Formik, Form, Field, type FormikHelpers } from 'formik';
import { useRouter } from 'next/navigation';
import { storeToken } from '../lib/auth';

type FormValues = {
  username: string;
  password: string;
};

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

const LoginForm = () => {
  const initialValues: FormValues = {
    username: '',
    password: '',
  };
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const onSubmit = async (
    values: FormValues,
    helpers: FormikHelpers<FormValues>,
  ) => {
    setErrorMessage(null);
    try {
      const response = await fetch(`${BACKEND_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        setErrorMessage(
          payload?.message ?? 'Credenciales incorrectas, vuelve a intentar.',
        );
        return;
      }

      const body = (await response.json()) as { token?: string };
      if (!body.token) {
        throw new Error('No se pudo recuperar el token');
      }

      storeToken(body.token);
      router.replace('/products');
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'No fue posible iniciar sesión';
      setErrorMessage(message);
    } finally {
      helpers.setSubmitting(false);
    }
  };

  return (
    <div className="lg-page">
      <div className="lg-card">
        <header className="lg-header">
          <p>Banco Digital</p>
        </header>

        <Formik initialValues={initialValues} onSubmit={onSubmit}>
          {({ isSubmitting }) => (
            <Form className="lg-form">
              <div className="lg-fieldGroup">
                <label htmlFor="username">Usuario</label>
                <Field
                  type="text"
                  name="username"
                  id="username"
                  placeholder="demo"
                  className="lg-input"
                />
              </div>

              <div className="lg-fieldGroup">
                <label htmlFor="password">Contraseña</label>
                <Field
                  type="password"
                  name="password"
                  id="password"
                  placeholder="•••••••••••••"
                  className="lg-input"
                />
              </div>

              {errorMessage && (
                <div className="lg-feedback">{errorMessage}</div>
              )}

              <button
                type="submit"
                className="lg-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Validando...' : 'Ingresar'}
              </button>

              <a className="lg-link" href="#">
                ¿Olvidó su contraseña?
              </a>

              <div className="lg-separator" />

              <section className="lg-testCreds">
                <p className="lg-testTitle">Credenciales de prueba:</p>
                <p>
                  <strong>Usuario:</strong> demo
                </p>
                <p>
                  <strong>Contraseña:</strong> demo
                </p>
              </section>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default LoginForm;
