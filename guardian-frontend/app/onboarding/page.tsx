'use client';

import { useEffect, useState, type ChangeEvent } from 'react';
import { Formik, Form, Field, type FormikHelpers } from 'formik';
import { useRouter } from 'next/navigation';
import { clearToken, getValidToken } from '../../lib/auth';
import Breadcrumb from '../../components/breadcrumb';

type OnboardingForm = {
  nombre: string;
  documento: string;
  email: string;
  montoInicial: number;
};

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export default function OnboardingPage() {
  const router = useRouter();
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const token = getValidToken();
    if (!token) {
      router.replace('/');
    }
  }, [router]);

  const validate = (values: OnboardingForm) => {
    const errors: Partial<Record<keyof OnboardingForm, string>> = {};

    if (!values.nombre.trim()) {
      errors.nombre = 'El nombre es obligatorio';
    }

    if (!values.documento.trim()) {
      errors.documento = 'El documento es obligatorio';
    }

    if (!values.email.trim()) {
      errors.email = 'El email es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = 'Ingresa un email válido';
    }

    if (!values.montoInicial || Number(values.montoInicial) <= 0) {
      errors.montoInicial = 'Ingresa un monto inicial mayor a cero';
    }

    return errors;
  };

  const onSubmit = async (
    values: OnboardingForm,
    helpers: FormikHelpers<OnboardingForm>,
  ) => {
    setStatusMessage(null);
    setErrorMessage(null);

    const token = getValidToken();
    if (!token) {
      router.replace('/');
      return;
    }

    try {
      const response = await fetch(`${BACKEND_URL}/onboarding`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...values,
          montoInicial: Number(values.montoInicial),
          productId: 1, // valor fijo
        }),
      });

      if (response.status === 401) {
        clearToken();
        router.replace('/');
        return;
      }

      if (!response.ok) {
        const payload = await response.json().catch(() => null);
        setErrorMessage(
          payload?.message ?? 'Error al crear la solicitud de onboarding',
        );
        return;
      }

      setStatusMessage('Solicitud de onboarding creada exitosamente');
      helpers.resetForm();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Error desconocido';
      setErrorMessage(message);
    } finally {
      helpers.setSubmitting(false);
    }
  };

  const initialValues: OnboardingForm = {
    nombre: '',
    documento: '',
    email: '',
    montoInicial: 0,
  };

  return (
    <Formik initialValues={initialValues} validate={validate} onSubmit={onSubmit}>
      {({ isSubmitting, errors, touched, setFieldValue }) => (
        <main className="ob-page">
          <div className="ob-container">
            <header className="ob-header bg-slate-900 text-white">
              <div>
                <Breadcrumb
                  items={[
                    { label: 'Inicio', href: '/products' },
                    { label: 'Onboarding' },
                    { label: 'Registrar cliente' },
                  ]}
                />
              </div>
            </header>

            <section className="ob-formCard">
              {statusMessage && (
                <div className="ob-feedbackSuccess">{statusMessage}</div>
              )}

              {errorMessage && (
                <div className="ob-feedbackError">{errorMessage}</div>
              )}

              <Form className="ob-form">
                <div className="ob-formControl">
                  <label htmlFor="nombre">Nombre</label>
                  <Field
                    id="nombre"
                    name="nombre"
                    type="text"
                    className="ob-input"
                    placeholder="Ej. Ana Robles"
                  />
                  {touched.nombre && errors.nombre && (
                    <span className="ob-fieldError">{errors.nombre}</span>
                  )}
                </div>

                <div className="ob-formControl">
                  <label htmlFor="documento">Documento</label>
                  <Field
                    id="documento"
                    name="documento"
                    type="text"
                    className="ob-input"
                    placeholder="CC 123456789"
                  />
                  {touched.documento && errors.documento && (
                    <span className="ob-fieldError">{errors.documento}</span>
                  )}
                </div>

                <div className="ob-formControl">
                  <label htmlFor="email">Email</label>
                  <Field
                    id="email"
                    name="email"
                    type="email"
                    className="ob-input"
                    placeholder="correo@ejemplo.com"
                  />
                  {touched.email && errors.email && (
                    <span className="ob-fieldError">{errors.email}</span>
                  )}
                </div>

                <div className="ob-formControl">
                  <label htmlFor="montoInicial">Monto inicial</label>
                  <Field
                    id="montoInicial"
                    name="montoInicial"
                    type="number"
                    className="ob-input"
                    placeholder="5000"
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      setFieldValue('montoInicial', Number(event.target.value))
                    }
                  />
                  {touched.montoInicial && errors.montoInicial && (
                    <span className="ob-fieldError">{errors.montoInicial}</span>
                  )}
                </div>

                <button
                  type="submit"
                  className="ob-primaryButton pr-onboardingButton"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar solicitud'}
                </button>
              </Form>
            </section>
          </div>
        </main>
      )}
    </Formik>
  );
}
