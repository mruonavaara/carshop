import { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import Button from '@mui/material/Button';

import AddCar from './AddCar';

import type { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import EditCar from './EditCar';

export type TCar = {
  brand: string;
  model: string;
  color: string;
  fuel: string;
  modelYear: number;
  price: number;
};

function CarList() {
  const [cars, setCars] = useState<TCar[]>([])

  const columns: GridColDef[] = [
    { field: 'brand', headerName: 'Brand', flex: 2 },
    { field: 'model', headerName: 'Model', flex: 2 },
    { field: 'color', headerName: 'Color', flex: 1 },
    { field: 'fuel', headerName: 'Fuel', flex: 1 },
    { field: 'modelYear', headerName: 'Model Year', flex: 1 },
    { field: 'price', headerName: 'Price', flex: 1 },
    {
      field: 'actions',
      type: 'actions',
      renderCell: (params: GridRenderCellParams) => (
        <>
          <EditCar url={params.row._links.self.href} car={params.row} updateCar={updateCar} />
          <Button color="error" onClick={() => handleDelete(params.row._links.self.href)}>
            Delete
          </Button>
        </>
      ),
      flex: 2
    }
  ];

  const handleDelete = (url: string) => {
    if (!confirm('Are you sure you want to delete the car?')) {
      return;
    }

    deleteCar(url);
  }

  const getCars = async () => {
    try {
      const response = await fetch('https://car-rest-service-carshop.2.rahtiapp.fi/cars');
      if (!response.ok) {
        throw new Error('Error while fetching cars: ${response.statusText}');
      }
      const data = await response.json();
      setCars(data._embedded.cars);
    } catch (err) {
      console.error(err);
    }
  }

  const deleteCar = (url) => {
    fetch(url, { method: 'DELETE' })
      .then(response => {
        if (!response.ok) {
          throw new Error('Error while deleting car: ${response.statusText}');
        }
        getCars(); // Refresh the car list
      })
      .catch(err => {
        console.error(err);
      });
  };

  const addCar = async (car: TCar) => {
    try {
      const response = await fetch('https://car-rest-service-carshop.2.rahtiapp.fi/cars', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(car)
      });
      if (!response.ok) {
        throw new Error('Error while adding car: ${response.statusText}');
      }
      getCars(); // Refresh the car list
    } catch (err) {
      console.error(err);
    }
  };

  const updateCar = async (url: string, car: TCar) => {
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(car)
      });
      if (!response.ok) {
        throw new Error('Error while updating car: ${response.statusText}');
      }
      getCars(); // Refresh the car list
    } catch (err) {
      console.error(err);
    }
  };


  useEffect(() => { getCars() }, []);

  return (
    <div>
        <AddCar addCar={addCar} />
        <DataGrid
          rows={cars}
          columns={columns}
          getRowId={(row) => row._links.self.href}
        />
    </div>
  );
}


export default CarList;