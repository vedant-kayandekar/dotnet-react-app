import React from 'react';
import { Grid, TextField , Button} from "@mui/material";
import { styled } from "@mui/material/styles";
import useForm from './useForm';

// Styled Root Component
const Root = styled('form')(({ theme }) => ({
  '& .MuiTextField-root': {
    margin: theme.spacing(1),
    minWidth: 230,
  },
}));

const initialFieldValues = {
  firstName: '',
  email: '',
  mobile: '',
  age: '',
  state: '',
  zipcode: '',
  createdAt: '',
};

const CrmCandidateForm = () => {

  const validate = () => {
    let temp = {};
    temp.firstName = values.firstName ? "" : "This field is required.";
    temp.email = (/^$|.+@.+..+/).test(values.email) ? "" : "This field is required.";
    temp.phone = values.phone ? "" : "This field is required.";
    temp.age = values.age ? "" : "This field is required.";
    temp.state = values.state ? "" : "This field is required.";
    temp.zipcode = values.zipcode ? "" : "This field is required.";
    temp.createdAt = values.createdAt ? "" : "This field is required.";
    
    setErrors({
      ...temp
    })

    return Object.values(temp).every(x => x === "")
};



  const {
    values,
    setValues,
    errors,
    setErrors,
    handleInputChange,
  } = useForm(initialFieldValues);

  const handleSubmit = e => {
    e.preventDefault()
    if(validate()){
      window.alert('validation succeeded')
    }
  }

  return (
    <form autoComplete="off" noValidate onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <TextField
            name="firstName"
            variant="outlined"
            label="Name"
            value={values.firstName}
            onChange={handleInputChange}
          />
          <TextField
            name="email"
            variant="outlined"
            label="Email"
            value={values.email}
            onChange={handleInputChange}
          />
          <TextField
            name="phone"
            variant="outlined"
            label="Phone"
            value={values.phone}
            onChange={handleInputChange}
          />
          <TextField
            name="age"
            variant="outlined"
            label="Age"
            value={values.age}
            onChange={handleInputChange}
          />
          <TextField
            name="state"
            variant="outlined"
            label="State"
            value={values.state}
            onChange={handleInputChange}
          />
          <TextField
            name="zipcode"
            variant="outlined"
            label="Zipcode"
            value={values.zipcode}
            onChange={handleInputChange}
          />
          <TextField
            name="createdAt"
            variant="outlined"
            label="Created At"
            value={values.createdAt}
            onChange={handleInputChange}
          />
          <div>
            <Button
            variant="contained"
            color="primary"
            type="submit"
            onSubmit={handleSubmit}
            >
              Submit
            </Button>
            <Button
            variant="contained"
            >
              Reset
            </Button>
          </div>
        </Grid>
      </Grid>
    </form>
  );
};

export default CrmCandidateForm;