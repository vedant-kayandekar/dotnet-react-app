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

  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageClick = (imageSrc) => {
    setSelectedImage(imageSrc);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  return (
    <div className="container mx-auto p-6">
      {/* Card Container */}
      <div className="bg-white shadow-lg rounded-lg p-6 mb-10">
        {/* Form */}
        <div className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-black-500 pb-2">
           CRM Candidates
        </div>
        <CrmCandidateForm {...{ currentId, setCurrentId }} />
      </div>

      {/* Table */}
      <div className="bg-white shadow-lg rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">CRM Candidate List</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-4 py-2 border">Image</th>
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
                    <td className="px-4 py-2 border">
                      {record.imageSrc ? (
                        <img
                          src={record.imageSrc}
                          alt={record.firstName}
                          className="w-16 h-16 object-cover rounded-full cursor-pointer"
                          onClick={() => handleImageClick(record.imageSrc)}
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-200 flex items-center justify-center rounded-full text-sm text-gray-500">
                          No Image
                        </div>
                      )}
                    </td>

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
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="relative bg-white p-4 rounded-lg shadow-lg">
            <button
              onClick={closeImage}
              className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-md"
            >
              ✕
            </button>
            <img src={selectedImage} alt="Selected" className="w-80 h-auto rounded-lg" />
          </div>
        </div>
      )}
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
