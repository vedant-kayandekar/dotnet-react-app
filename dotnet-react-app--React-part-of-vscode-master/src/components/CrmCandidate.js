import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import * as actions from "../actions/crmCandidate";
import CrmCandidateForm from "./CrmCandidateForm";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const CrmCandidate = (props) => {
  const [currentId, setCurrentId] = useState(0);

  useEffect(() => {
    props.fetchAllCrmCandidate();
  }, []);

  const onDelete = (id) => {
    if (window.confirm("Are you sure to delete this record?")) {
      props.deleteCrmCandidate(id);
    }
  };

  return (
    <div className="container mx-auto p-6">
      {/* Card Container */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-10">
        {/* Form */}
        <CrmCandidateForm {...{ currentId, setCurrentId }} />
      </div>

      {/* Table */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">CRM Candidate List</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">Email</th>
                <th className="px-4 py-2 border">Mobile</th>
                <th className="px-4 py-2 border">Age</th>
                <th className="px-4 py-2 border">Department</th>
                <th className="px-4 py-2 border">State</th>
                {/* <th className="px-4 py-2 border">Zipcode</th> */}
                <th className="px-4 py-2 border">Created At</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {props.crmCandidateList && props.crmCandidateList.length > 0 ? (
                props.crmCandidateList.map((record, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border">{record.firstName}</td>
                    <td className="px-4 py-2 border">{record.email}</td>
                    <td className="px-4 py-2 border">{record.phone}</td>
                    <td className="px-4 py-2 border">{record.age}</td>
                    <td className="px-4 py-2 border">{record.city}</td>
                    <td className="px-4 py-2 border">{record.state}</td>
                    {/* <td className="px-4 py-2 border">{record.zipcode}</td> */}
                    <td className="px-4 py-2 border">{record.createdAt}</td>
                    <td className="px-4 py-2 border">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => setCurrentId(record.id)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <EditIcon fontSize="small" />
                        </button>
                        <button
                          onClick={() => onDelete(record.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <DeleteIcon fontSize="small" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center text-gray-500 py-4 border"
                  >
                    No records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  crmCandidateList: state.crmCandidate?.list || [],
});

const mapActionToProps = {
  fetchAllCrmCandidate: actions.fetchAll,
  deleteCrmCandidate: actions.Delete,
};

export default connect(mapStateToProps, mapActionToProps)(CrmCandidate);
