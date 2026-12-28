'use client';
import { useParams } from 'next/navigation';

export default function ProductsDetailPage() {
  const params = useParams(); 
  
  return (
    <>
      <h1>Products Detail Page</h1>
      <p>{params?.productId}</p>
    </>
  );
}
