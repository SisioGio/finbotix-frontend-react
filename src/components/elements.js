export const InputField = ({ placeholder, value, onChange,className}) => (
    <input
      type="text"
      placeholder={placeholder}
      value={value}
      
      onChange={onChange}
      className={`w-full px-4 py-3 rounded-xl border border-gray-300 bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-200 placeholder-gray-400 text-gray-800 ${className?className:''}`}
    />
  );
  
  export const TextArea = ({ placeholder, value, onChange,className }) => (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={4}
      className={`w-full px-4 py-3 rounded-xl border border-gray-300 bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition duration-200 placeholder-gray-400 text-gray-800 resize-none ${className?className:''}`}
    />
  );
  