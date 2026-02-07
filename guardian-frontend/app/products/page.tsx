'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Breadcrumb from '../../components/breadcrumb';
import { getValidToken } from '../../lib/auth';

type Product = {
  id: number;
  nombre: string;
  precio: number;
};

const BACKEND_URL =
  process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = getValidToken();
    if (!token) {
      setIsLoading(false);
      router.replace('/');
      return;
    }

    const loadProducts = async () => {
      setIsLoading(true);

      try {
        const response = await fetch(`${BACKEND_URL}/products`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.status === 401) {
          setIsLoading(false);
          router.replace('/');
          return;
        }

        if (!response.ok) {
          throw new Error('No fue posible cargar los productos');
        }

        const data = (await response.json()) as Product[];
        setProducts(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : 'No fue posible consultar los planes en este momento',
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, [router]);

  return (
    <main className="pr-page">
      <div className="pr-container">
        <header className="pr-header bg-slate-900 text-white">
          <div>
            <Breadcrumb
              items={[
                { label: 'Inicio', href: '/products' },
                { label: 'Productos' },
              ]}
            />
          </div>
        </header>

        {error && <div className="pr-feedbackError">{error}</div>}

        {isLoading ? (
          <div className="pr-loader">Cargando productos...</div>
        ) : (
          <div className="pr-productsGrid">
            {products.map((product) => (
              <article key={product.id} className="pr-productCard">
                <div className="pr-productHeader">
                  <h2 className="pr-productName">{product.nombre}</h2>
                  <span className="pr-productTag">#{product.id}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
