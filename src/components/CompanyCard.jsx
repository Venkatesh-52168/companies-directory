const CompanyCard = ({ c }) => {
  return (
    <div className="border rounded-lg p-4 shadow-sm bg-white  hover:shadow-md transition text-left">
      <h2 className="text-xl font-bold text-blue-800 mb-2">{c.name}</h2>  
      <p className="text-md font-medium text-gray-700 mb-1">Industry: {c.industry}</p>
      <p className="text-sm font-medium text-gray-500">Location: {c.location}</p>
    </div>
  );
};

export default CompanyCard;
