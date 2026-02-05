import { Typography } from '@mui/material'
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';
import React, { useMemo } from 'react'


const Products = () => {



  const products = [
    { id: 1, name: "Laptop Pro 15", price: 1200, category: "Electronics", stock: 25, rating: 4.5, sku: "LP15-001", createdAt: "2026-02-01" },
    { id: 2, name: "Wireless Mouse", price: 25, category: "Accessories", stock: 150, rating: 4.2, sku: "WM-002", createdAt: "2026-02-01" },
    { id: 3, name: "Mechanical Keyboard", price: 85, category: "Accessories", stock: 80, rating: 4.7, sku: "MK-003", createdAt: "2026-02-01" },
    { id: 4, name: "Smartphone X", price: 999, category: "Electronics", stock: 40, rating: 4.6, sku: "SPX-004", createdAt: "2026-02-01" },
    { id: 5, name: "Headphones", price: 150, category: "Audio", stock: 60, rating: 4.3, sku: "HP-005", createdAt: "2026-02-01" },
    { id: 6, name: "Bluetooth Speaker", price: 70, category: "Audio", stock: 100, rating: 4.4, sku: "BS-006", createdAt: "2026-02-01" },
    { id: 7, name: "Gaming Monitor", price: 300, category: "Electronics", stock: 30, rating: 4.8, sku: "GM-007", createdAt: "2026-02-01" },
    { id: 8, name: "USB-C Cable", price: 10, category: "Accessories", stock: 500, rating: 4.1, sku: "UC-008", createdAt: "2026-02-01" },
    { id: 9, name: "Power Bank 20K", price: 45, category: "Electronics", stock: 120, rating: 4.5, sku: "PB-009", createdAt: "2026-02-01" },
    { id: 10, name: "Smart Watch", price: 250, category: "Wearables", stock: 70, rating: 4.6, sku: "SW-010", createdAt: "2026-02-01" },

    { id: 11, name: "Tablet Mini", price: 400, category: "Electronics", stock: 50, rating: 4.3, sku: "TM-011", createdAt: "2026-02-01" },
    { id: 12, name: "External SSD 1TB", price: 180, category: "Storage", stock: 90, rating: 4.7, sku: "ES-012", createdAt: "2026-02-01" },
    { id: 13, name: "Webcam HD", price: 60, category: "Accessories", stock: 110, rating: 4.2, sku: "WC-013", createdAt: "2026-02-01" },
    { id: 14, name: "Router AX6000", price: 220, category: "Networking", stock: 35, rating: 4.6, sku: "RT-014", createdAt: "2026-02-01" },
    { id: 15, name: "Gaming Chair", price: 350, category: "Furniture", stock: 20, rating: 4.4, sku: "GC-015", createdAt: "2026-02-01" },
    { id: 16, name: "Office Desk", price: 500, category: "Furniture", stock: 15, rating: 4.5, sku: "OD-016", createdAt: "2026-02-01" },
    { id: 17, name: "Graphic Tablet", price: 140, category: "Accessories", stock: 65, rating: 4.3, sku: "GT-017", createdAt: "2026-02-01" },
    { id: 18, name: "VR Headset", price: 450, category: "Gaming", stock: 18, rating: 4.6, sku: "VR-018", createdAt: "2026-02-01" },
    { id: 19, name: "Drone Camera", price: 800, category: "Electronics", stock: 10, rating: 4.7, sku: "DR-019", createdAt: "2026-02-01" },
    { id: 20, name: "Smart TV 55\"", price: 700, category: "Electronics", stock: 22, rating: 4.5, sku: "TV-020", createdAt: "2026-02-01" },

    { id: 21, name: "Fitness Band", price: 80, category: "Wearables", stock: 200, rating: 4.2, sku: "FB-021", createdAt: "2026-02-01" },
    { id: 22, name: "Laptop Stand", price: 35, category: "Accessories", stock: 140, rating: 4.4, sku: "LS-022", createdAt: "2026-02-01" },
    { id: 23, name: "Noise Cancelling Earbuds", price: 180, category: "Audio", stock: 75, rating: 4.6, sku: "NE-023", createdAt: "2026-02-01" },
    { id: 24, name: "Portable Projector", price: 320, category: "Electronics", stock: 28, rating: 4.3, sku: "PP-024", createdAt: "2026-02-01" },
    { id: 25, name: "Action Camera", price: 280, category: "Electronics", stock: 33, rating: 4.5, sku: "AC-025", createdAt: "2026-02-01" },
    { id: 26, name: "Smart Home Hub", price: 150, category: "Smart Home", stock: 55, rating: 4.1, sku: "SH-026", createdAt: "2026-02-01" },
    { id: 27, name: "Electric Scooter", price: 900, category: "Transport", stock: 12, rating: 4.4, sku: "ES-027", createdAt: "2026-02-01" },
    { id: 28, name: "Gaming Console", price: 500, category: "Gaming", stock: 45, rating: 4.8, sku: "GCN-028", createdAt: "2026-02-01" },
    { id: 29, name: "4K Camera Lens", price: 650, category: "Photography", stock: 9, rating: 4.7, sku: "CL-029", createdAt: "2026-02-01" },
    { id: 30, name: "Smart Door Lock", price: 220, category: "Smart Home", stock: 40, rating: 4.3, sku: "SDL-030", createdAt: "2026-02-01" }
  ];

  const columns = useMemo(() => [
    { accessorKey: "id", header: "ID" },
    { accessorKey: "name", header: "NAME" },
    { accessorKey: "price", header: "PRICE" },
  ], [])

  const table = useMaterialReactTable({
    columns,
    data: products,
    enableColumnFilters: true,
  })

  return (
    <>
      <Typography variant='h6'>
        Products
      </Typography>
      <MaterialReactTable table={table} />
    </>
  )
}

export default Products