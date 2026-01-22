import React from "react";

export default function Button({ children, onClick, disabled, variant = "dark" }) {
  const base =
    "w-full py-2.5 rounded-xl font-semibold transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed";

  const styles = {
    dark: "bg-gray-900 text-white hover:bg-black shadow-md hover:shadow-lg",
    blue: "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:opacity-95 shadow-md hover:shadow-lg",
    green: "bg-gradient-to-r from-emerald-600 to-green-600 text-white hover:opacity-95 shadow-md hover:shadow-lg"
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles[variant]}`}
    >
      {children}
    </button>
  );
}
























// import React from "react";

// export default function Button({ children, onClick, disabled, variant = "dark" }) {
//   const base =
//     "w-full py-2 rounded-lg font-semibold transition disabled:opacity-60 disabled:cursor-not-allowed";

//   const styles = {
//     dark: "bg-black text-white hover:bg-gray-900",
//     blue: "bg-blue-600 text-white hover:bg-blue-700",
//     green: "bg-green-600 text-white hover:bg-green-700"
//   };

//   return (
//     <button className={`${base} ${styles[variant]}`} onClick={onClick} disabled={disabled}>
//       {children}
//     </button>
//   );
// }
