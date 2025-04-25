import React, { useEffect } from "react";
import { connect } from "react-redux";
import * as actions from "../actions/crmCandidate";
import CrmCandidateForm from "./CrmCandidateForm";
import {
  Grid,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  ButtonGroup,
  Button,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledPaper = styled(Paper)(({ theme }) => ({
  margin: theme.spacing(2),
  padding: theme.spacing(2),
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  "&.MuiTableCell-head": {
    fontSize: "1.25rem",
  },
}));

const CrmCandidate = (props) => {
  useEffect(() => {
    props.fetchAllCrmCandidate();
  }, [props.fetchAllCrmCandidate]);

  return (
    <StyledPaper elevation={3}>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <CrmCandidateForm />
        </Grid>
        <Grid item xs={6}>
          <TableContainer>
            <Table>
              <TableHead className={styled.root}>
                <TableRow>
                  <StyledTableCell>Name</StyledTableCell>
                  <StyledTableCell>Email</StyledTableCell>
                  <StyledTableCell>Mobile</StyledTableCell>
                  <StyledTableCell>Age</StyledTableCell>
                  <StyledTableCell>State</StyledTableCell>
                  <StyledTableCell>Zipcode</StyledTableCell>
                  <StyledTableCell>CreatedAt</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {props.crmCandidateList && props.crmCandidateList.length > 0 ? (
                  props.crmCandidateList.map((record, index) => (
                    <TableRow key={index} hover>
                      <TableCell>{record.firstName}</TableCell>
                      <TableCell>{record.email}</TableCell>
                      <TableCell>{record.phone}</TableCell>
                      <TableCell>{record.age}</TableCell>
                      <TableCell>{record.state}</TableCell>
                      <TableCell>{record.zipcode}</TableCell>
                      <TableCell>{record.createdAt}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3}>No records found</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>
      </Grid>
    </StyledPaper>
  );
};

const mapStateToProps = (state) => ({
  crmCandidateList: state.crmCandidate?.list || [],
});

const mapActionToProps = {
  fetchAllCrmCandidate: actions.fetchAll,
};

export default connect(mapStateToProps, mapActionToProps)(CrmCandidate);