import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { applicationService } from '../services/api';
import toast from 'react-hot-toast';

const ApplicationForm: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    applicationType: '',
    visaType: '',
    personalInfo: {
      fullName: '',
      dateOfBirth: '',
      nationality: '',
      passportNumber: '',
    },
    travelInfo: {
      destination: '',
      purposeOfVisit: '',
      departureDate: '',
      returnDate: '',
    },
    notes: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      if (name.includes('.')) {
        const [parent, child] = name.split('.');
        return {
          ...prev,
          [parent]: { ...prev[parent as keyof typeof prev], [child]: value },
        };
      }
      return { ...prev, [name]: value };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await applicationService.createApplication(formData);
      toast.success('Application submitted successfully!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">New Application</h1>

      <form onSubmit={handleSubmit} className="max-w-2xl bg-white rounded-lg shadow p-8">
        {/* Application Type */}
        <div className="mb-6">
          <label className="block text-sm font-semibold mb-2">Application Type *</label>
          <select
            name="applicationType"
            value={formData.applicationType}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value="">Select type</option>
            <option value="student">Student Visa</option>
            <option value="work">Work Visa</option>
            <option value="business">Business Visa</option>
            <option value="visit">Visit Visa</option>
            <option value="settlement">Settlement</option>
          </select>
        </div>

        {/* Personal Information */}
        <h3 className="text-xl font-bold mb-4">Personal Information</h3>
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Full Name *</label>
          <input
            type="text"
            name="personalInfo.fullName"
            value={formData.personalInfo.fullName}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Date of Birth *</label>
          <input
            type="date"
            name="personalInfo.dateOfBirth"
            value={formData.personalInfo.dateOfBirth}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Nationality *</label>
            <input
              type="text"
              name="personalInfo.nationality"
              value={formData.personalInfo.nationality}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Passport Number *</label>
            <input
              type="text"
              name="personalInfo.passportNumber"
              value={formData.personalInfo.passportNumber}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Travel Information */}
        <h3 className="text-xl font-bold mb-4">Travel Information</h3>
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Destination *</label>
          <input
            type="text"
            name="travelInfo.destination"
            value={formData.travelInfo.destination}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Purpose of Visit *</label>
          <input
            type="text"
            name="travelInfo.purposeOfVisit"
            value={formData.travelInfo.purposeOfVisit}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Departure Date *</label>
            <input
              type="date"
              name="travelInfo.departureDate"
              value={formData.travelInfo.departureDate}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Return Date *</label>
            <input
              type="date"
              name="travelInfo.returnDate"
              value={formData.travelInfo.returnDate}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Notes */}
        <div className="mb-8">
          <label className="block text-sm font-semibold mb-2">Additional Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
            placeholder="Any additional information you'd like to provide..."
          />
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={loading}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition"
          >
            {loading ? 'Submitting...' : 'Submit Application'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-50 transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationForm;
