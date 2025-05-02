//components / CrmCandidateForm.js
import React, { useEffect } from 'react';
import { Grid, TextField, Button, } from "@mui/material";
import { styled } from "@mui/material/styles";
import useForm from './useForm';
import { connect } from "react-redux";
import * as actions from "../actions/crmCandidate";
import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from "@mui/material";

// Styled Root Component
const Root = styled('form')(({ theme }) => ({
  '& .MuiTextField-root': {
    margin: theme.spacing(1),
    minWidth: 230,
  },
}));

const defaultImageSrc = "/images/default.jpg";

const initialFieldValues = {
  firstName: '',
  email: '',
  phone: '',
  age: '',
  address: '',
  city: '',
  state: '',
  zipcode: '',
  imageName: '',
  imageSrc: defaultImageSrc,
  imageFile: null,
  createdAt: new Date().toISOString(),
};

const CrmCandidateForm = (props) => {

  const validate = (fieldValues = values) => {
    let temp = { ...errors };
  
    if ("firstName" in fieldValues) {
      temp.firstName = fieldValues.firstName ? "" : "First name is required.";
    }
  
    if ("email" in fieldValues) {
      temp.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fieldValues.email)
        ? ""
        : "Invalid email format. Please enter a valid email.";
    }
  
    if ("phone" in fieldValues) {
      temp.phone = /^[0-9]{10}$/.test(fieldValues.phone)
        ? ""
        : "Phone number must be 10 digits.";
    }
  
    if ("age" in fieldValues) {
      temp.age = fieldValues.age && !isNaN(fieldValues.age) && fieldValues.age > 0
        ? ""
        : "Please enter a valid age.";
    }
  
    if ("address" in fieldValues) {
      temp.address = fieldValues.address ? "" : "Address is required.";
    }
  
    if ("city" in fieldValues) {
      temp.city = fieldValues.city ? "" : "City is required.";
    }
  
    if ("state" in fieldValues) {
      temp.state = fieldValues.state ? "" : "State is required.";
    }
    if ("imageSrc" in fieldValues) {
      temp.imageSrc = fieldValues.imageSrc ? "" : "State is required.";
    }

    if ("zipcode" in fieldValues) {
      temp.zipcode = /^[0-9]{6}$/.test(fieldValues.zipcode)
        ? ""
        : "Zip code must be 5 digits.";
    }
  
    setErrors({
      ...temp,
    });
  
    if (fieldValues === values) {
      return Object.values(temp).every((x) => x === "");
    }
  };



  const {
    values,
    setValues,
    errors,
    setErrors,
    handleInputChange,
    resetForm
  } = useForm(initialFieldValues, validate, props.setCurrentId);


  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const candidateData = {
        ...values,
        imageName: values.imageName, 
        imageFile: values.imageFile, 
        imageSrc: values.imageSrc, 
      };
      console.log(candidateData)
  
      props.createCrmCandidate(candidateData, () => {
        window.alert("Inserted successfully!");
        // props.fetchAllCrmCandidate();
        resetForm();
      });
    }
  };

  const handleUpdate = () => {
    if (validate()) {
      const candidateData = {
        ...values,
        imageName: values.imageName, 
        imageFile: values.imageFile, 
        
      };
      console.log(candidateData)
      
      
      props.updateCrmCandidate(props.currentId, candidateData, () => {
        window.alert("Updated successfully.");
        resetForm();
      });
    }
  };
  


  useEffect(() => {
    if (props.currentId !== 0) {
      setValues({
        ...props.crmCandidateList.find(x => x.id === props.currentId)
      })
      setErrors({})
    }

  }, [props.currentId])

  const showPreview = e =>{
    if(e.target.files && e.target.files[0]){
      let imageFile = e.target.files[0];
      const reader = new FileReader();
      reader.onload = x=>{
        setValues({
          ...values,
          imageFile,
          imageSrc : x.target.result
        })
      }
      reader.readAsDataURL(imageFile)
    }
    else{
      setValues({
        ...values,
        imageFile:null,
        imageSrc: defaultImageSrc
      })
    }
  }

  const applyErrorClass = field => ((field in errors && errors[field]===false)?'invalid-field':'')

  return (
    <form
  autoComplete="off"
  noValidate
  onSubmit={props.currentId === 0 ? handleSubmit : handleUpdate}
  className="bg-white p-6 rounded-lg shadow-md max-w-5xl mx-auto"
>
  <Grid container spacing={3}>
    {/* First Name */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="firstName"
        variant="outlined"
        label="First Name"
        value={values.firstName}
        onChange={handleInputChange}
        {...(errors.firstName && { error: true, helperText: errors.firstName })}
      />
    </Grid>

    {/* Email */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="email"
        variant="outlined"
        label="Email"
        value={values.email}
        onChange={handleInputChange}
        {...(errors.email && { error: true, helperText: errors.email })}
      />
    </Grid>

    {/* Phone */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="phone"
        variant="outlined"
        label="Phone"
        value={values.phone}
        onChange={handleInputChange}
        {...(errors.phone && { error: true, helperText: errors.phone })}
      />
    </Grid>

    {/* Age */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="age"
        variant="outlined"
        label="Age"
        value={values.age}
        onChange={handleInputChange}
        {...(errors.age && { error: true, helperText: errors.age })}
      />
    </Grid>

    {/* Address */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="address"
        variant="outlined"
        label="Address"
        value={values.address}
        onChange={handleInputChange}
        {...(errors.address && { error: true, helperText: errors.address })}
      />
    </Grid>

    {/* State */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="state"
        variant="outlined"
        label="State"
        value={values.state}
        onChange={handleInputChange}
        {...(errors.state && { error: true, helperText: errors.state })}
      />
    </Grid>

    {/* Department Select */}
    <Grid item xs={12} md={6}>
      <FormControl fullWidth variant="outlined" error={!!errors.city}>
        <InputLabel id="department-label">Department</InputLabel>
        <Select
          labelId="department-label"
          id="department"
          name="city"
          value={values.city}
          onChange={handleInputChange}
          label="Department"
        >
          <MenuItem value="">Select Department</MenuItem>
          <MenuItem value="HR">HR</MenuItem>
          <MenuItem value="Sales">Sales</MenuItem>
          <MenuItem value="Marketing">Marketing</MenuItem>
          <MenuItem value="Finance">Finance</MenuItem>
          <MenuItem value="IT">IT</MenuItem>
          <MenuItem value="Operations">Operations</MenuItem>
        </Select>
        {errors.city && <FormHelperText>{errors.city}</FormHelperText>}
      </FormControl>
    </Grid>

    {/* Zipcode */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="zipcode"
        variant="outlined"
        label="Zipcode"
        value={values.zipcode}
        onChange={handleInputChange}
        {...(errors.zipcode && { error: true, helperText: errors.zipcode })}
      />
    </Grid>

    {/* Created At (Read-Only) */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="createdAt"
        variant="outlined"
        label="Created At"
        value={values.createdAt}
        InputProps={{ readOnly: true }}
      />
    </Grid>
    {/* Image Name */}
    <Grid item xs={12} md={6}>
      <TextField
        fullWidth
        name="imageName"
        variant="outlined"
        label="Image Name"
        value={values.imageName}
        onChange={handleInputChange}
        {...(errors.imageName && { error: true, helperText: errors.imageName })}
      />
    </Grid>

    {/* Image Upload */}
    <Grid item xs={12} md={6}>
      <div className="flex flex-col items-center">
        <div className="w-32 h-32 mb-4">
          <img
            src={values.imageSrc}
            alt="Preview"
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
        </div>
        <input
          type="file"
          accept="image/*"
          className="mb-4 border-2 border-gray-300 p-2 rounded-lg"
          onChange={showPreview}
          id="image-uploader"
        />
      </div>
    </Grid>

    

    {/* Submit & Reset Buttons */}
    <Grid item xs={12}>
      <div className="flex justify-between gap-4">
        <Button variant="contained" color="primary" type="submit">
          Submit
        </Button>
        <Button variant="contained" onClick={resetForm}>
          Reset
        </Button>
      </div>
    </Grid>
  </Grid>
</form>



  );
};

const mapStateToProps = (state) => ({
  crmCandidateList: state.crmCandidate.list
});

const mapActionToProps = {
  createCrmCandidate: actions.create,
  updateCrmCandidate: actions.update,
  fetchAllCrmCandidate: actions.fetchAll,
};


export default connect(mapStateToProps, mapActionToProps)(CrmCandidateForm);



  // const handleUpdate = (candidateData) => {
  //   if (props.currentId !== 0) {
  //     props.updateCrmCandidate(props.currentId, candidateData, () => {
  //       window.alert("Updated successfully.");
  //       resetForm();
  //     });
  //   }
  // };
  
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (validate()) {
  //     const formData = new FormData();
  //     formData.append('firstName', values.firstName);
  //     formData.append('email', values.email);
  //     formData.append('phone', values.phone);
  //     formData.append('age', values.age);
  //     formData.append('address', values.address);
  //     formData.append('city', values.city);
  //     formData.append('state', values.state);
  //     formData.append('zipcode', values.zipcode);
  //     formData.append('createdAt', values.createdAt);
  //     formData.append('imageName', values.imageName);
  
  //     if (values.imageFile) {
  //       formData.append('imageFile', values.imageFile);
  //     }
  
  //     if (props.currentId === 0) {
  //       props.createCrmCandidate(formData, () => {
  //         window.alert("Inserted successfully!");
  //         resetForm();
  //       });
  //     } else {
  //       props.updateCrmCandidate(props.currentId, formData, () => {
  //         window.alert("Updated successfully.");
  //         resetForm();
  //       });
  //     }
  //   }
  // };
  
