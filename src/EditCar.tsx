import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

import type { TCar } from './CarList';

function EditCar({ updateCar, car, url }: { updateCar: (url: string, car: TCar) => void; car: TCar; url: string }) {
  const [open, setOpen] = React.useState(false);
  const [carForm, setCarForm] = React.useState({
    brand: car.brand,
    model: car.model,
    color: car.color,
    fuel: car.fuel,
    modelYear: car.modelYear,
    price: car.price
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setCarForm({
      ...carForm,
      [event.target.name]: event.target.value
    });
  }

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    updateCar(url, {...carForm, modelYear: parseInt(carForm.modelYear), price: parseFloat(carForm.price)});
    handleClose();
  };

  return (
    <React.Fragment>
      <Button onClick={handleClickOpen}>
        Edit
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add car</DialogTitle>
        <DialogContent>
          <form onSubmit={handleSubmit} id="add-car-form">
            <TextField
              autoFocus
              required
              margin="dense"
              id="brand"
              name="brand"
              label="Brand"
              type="text"
              fullWidth
              variant="standard"
              onChange={handleChange}
              value={carForm.brand}
            />
            <TextField
              required
              margin="dense"
              id="model"
              name="model"
              label="Model"
              type="text"
              fullWidth
              variant="standard"
              onChange={handleChange}
              value={carForm.model}
            />
            <TextField
              required
              margin="dense"
              id="color"
              name="color"
              label="Color"
              type="text"
              fullWidth
              variant="standard"
              onChange={handleChange}
              value={carForm.color}
            />
            <TextField
              required
              margin="dense"
              id="fuel"
              name="fuel"
              label="Fuel"
              type="text"
              fullWidth
              variant="standard"
              onChange={handleChange}
              value={carForm.fuel}
            />
            <TextField
              required
              margin="dense"
              id="modelYear"
              name="modelYear"
              label="Year"
              type="number"
              fullWidth
              variant="standard"
              onChange={handleChange}
              value={carForm.modelYear}
            />
            <TextField
              required
              margin="dense"
              id="price"
              name="price"
              label="Price"
              type="number"
              fullWidth
              variant="standard"
              onChange={handleChange}
              value={carForm.price}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button type="submit" form="add-car-form">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}

export default EditCar;